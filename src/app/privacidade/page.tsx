import type { Metadata } from 'next';
import { TextPage } from '@/components/TextPage';

export const metadata: Metadata = { title: 'Privacidade e dados', description: 'Como a TORNO trata seus dados pessoais, conforme a LGPD.' };

export default function Privacidade() {
  return (
    <TextPage kicker="LGPD · Lei 13.709/2018" title="Privacidade e seus dados">
      <p>Esta é uma loja de demonstração. Mesmo assim, ela trata dados como uma loja real trataria, e este texto explica como.</p>
      <h2>O que guardamos</h2>
      <p>Nome, e-mail, senha (só o resumo criptográfico, nunca a senha), endereço de entrega e o histórico dos seus pedidos. Não pedimos CPF nem dados de cartão: o pagamento acontece no ambiente do provedor de pagamento.</p>
      <h2>Para quê</h2>
      <p>Para processar e entregar pedidos (execução de contrato), cumprir obrigações fiscais e evitar fraude (legítimo interesse). E-mails de novidades só com o seu consentimento, que você pode retirar na sua conta.</p>
      <h2>Cookies</h2>
      <p>Usamos apenas o cookie de sessão necessário para manter você conectado, protegido contra leitura por scripts. A sacola fica guardada no seu navegador e contém só as peças escolhidas. Não há cookies de publicidade nem rastreadores de terceiros.</p>
      <h2>Seus direitos</h2>
      <p>Na sua conta você pode baixar uma cópia dos seus dados, mudar a preferência de e-mail e pedir a exclusão da conta. Respondemos pedidos de exclusão em até 15 dias. Pedidos pagos ficam guardados pelo prazo exigido pela legislação fiscal.</p>
      <h2>Contato do encarregado</h2>
      <p>privacidade@torno.example</p>
    </TextPage>
  );
}
