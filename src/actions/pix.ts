import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const pixInputSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  cpf: z.string().min(11, "CPF inválido"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(10, "Telefone inválido"),
  amount: z.number().positive("Valor deve ser positivo"),
  productName: z.string().default("Pedido VAUR"),
  referenceId: z.string().optional(),
});

export const createPixTransaction = createServerFn({ method: "POST" })
  .validator((data: z.infer<typeof pixInputSchema>) => pixInputSchema.parse(data))
  .handler(async ({ data }) => {
    try {
      // Verificar chave da API
      const apiKey = process.env.PARADISE_KEY;
      if (!apiKey) {
        console.error("ERRO: Variável de ambiente PARADISE_KEY não configurada");
        throw new Error("Erro de configuração do servidor");
      }

      const { name, cpf, email, phone, productName, amount, referenceId } = data;

      const orderReference = referenceId || `PEDIDO-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

      // O valor normalmente vem em centavos se o provedor esperar inteiro, mas no código antigo multiplicava/assumia centavos.
      // Vou assumir que 'amount' é enviado em reais, e se precisar converter pra centavos na API, multiplico por 100.
      // O código antigo enviava amount = 9990 e no console dizia Valor: payload.amount/100, ou seja, em centavos.
      // Então vamos garantir que convertemos para centavos (inteiro).
      const amountInCents = Math.round(amount * 100);

      const payload = {
        productHash: "prod_c0f05a6a02eb0537", // Conforme código anterior
        amount: amountInCents,
        description: productName,
        reference: orderReference,
        customer: {
          name,
          email,
          phone: phone.replace(/\D/g, ""),
          document: cpf.replace(/\D/g, ""),
        },
      };

      console.log(`Gerando PIX Paradise Pags - Valor: ${amount} - Pedido: ${orderReference}`);

      const response = await fetch("https://multi.paradisepags.com/api/v1/transaction.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": apiKey,
        },
        body: JSON.stringify(payload),
      });

      const responseData = await response.json();
      console.log("--- RESPOSTA PARADISE PAGS INICIAL ---");
      console.log(JSON.stringify(responseData, null, 2));
      console.log("--- FIM DA RESPOSTA ---");

      if (
        response.ok &&
        (responseData.status === "success" ||
          responseData.status === "pending" ||
          responseData.pix_code ||
          responseData.qr_code)
      ) {
        return {
          status: "success" as const,
          transaction_id: responseData.transaction_id || responseData.id || responseData.order_id,
          reference: responseData.reference || orderReference,
          pix_code:
            responseData.pix_code ||
            responseData.qr_code ||
            responseData.copy_paste ||
            responseData.emv ||
            responseData.payload ||
            responseData.code,
          pix_qr_code:
            responseData.pix_qr_code ||
            responseData.qr_code_base64 ||
            responseData.qrcode_base64 ||
            responseData.image_base64 ||
            responseData.qrcode_url ||
            responseData.image_url,
          amount: amount,
          expires_at: responseData.expires_at,
        };
      } else {
        console.error("Erro na resposta da Paradise Pags:", responseData);
        let errorMessage = "Falha ao processar o pagamento com a provedora";
        if (responseData.message) errorMessage = `Erro: ${responseData.message}`;
        else if (responseData.error) errorMessage = `Erro: ${responseData.error}`;
        throw new Error(errorMessage);
      }
    } catch (error: any) {
      console.error("Erro interno na API de PIX:", error);
      throw new Error(error.message || "Erro interno do servidor");
    }
  });
