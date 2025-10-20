import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface AccessRequestData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, company, message }: AccessRequestData = await req.json();

    console.log("Sending access request email for:", { name, email, company });

    // Send email to the admin
    const adminEmailResponse = await resend.emails.send({
      from: "DREAMER Accès <onboarding@resend.dev>",
      to: ["etiguert-dreamer@outlook.fr"],
      subject: `Nouvelle demande d'accès DREAMER - ${name}`,
      html: `
        <h1>Nouvelle demande d'accès DREAMER</h1>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h2>Informations du demandeur:</h2>
          <p><strong>Nom:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${company ? `<p><strong>Entreprise:</strong> ${company}</p>` : ''}
        </div>
        <div style="background: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h3>Message:</h3>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
        <p style="margin-top: 20px; color: #666; font-size: 12px;">
          Cette demande a été envoyée depuis le site DREAMER.
        </p>
      `,
    });

    // Send confirmation email to the user
    const userEmailResponse = await resend.emails.send({
      from: "DREAMER <onboarding@resend.dev>",
      to: [email],
      subject: "Demande d'accès DREAMER reçue",
      html: `
        <h1>Merci pour votre demande d'accès, ${name}!</h1>
        <p>Nous avons bien reçu votre demande d'accès à DREAMER.</p>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h2>Récapitulatif de votre demande:</h2>
          <p><strong>Nom:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${company ? `<p><strong>Entreprise:</strong> ${company}</p>` : ''}
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap; background: white; padding: 10px; border-radius: 4px;">${message}</p>
        </div>
        <p>Notre équipe examinera votre demande et vous contactera dans les plus brefs délais.</p>
        <p>Cordialement,<br>L'équipe DREAMER</p>
      `,
    });

    console.log("Emails sent successfully:", { adminEmailResponse, userEmailResponse });

    return new Response(
      JSON.stringify({ 
        success: true, 
        adminEmail: adminEmailResponse,
        userEmail: userEmailResponse 
      }), 
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-access-request function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);