import type { Metadata } from 'next';
import { TextPage } from '@/components/TextPage';

export const metadata: Metadata = { title: 'Trocas e quebra no transporte', description: 'Prazo de troca, devolução e reposição de peças quebradas no transporte.' };

export default function Trocas() {
  return (
    <TextPage kicker="Ajuda" title="Trocas e quebra no transporte">
      <h2>Arrependimento</h2>
      <p>Você tem 7 dias corridos depois da entrega para desistir da compra, como manda o Código de Defesa do Consumidor. Devolvemos o valor integral, frete incluído.</p>
      <h2>Chegou quebrada</h2>
      <p>Cerâmica e vidro viajam em embalagem para peça frágil. Se mesmo assim a peça chegar quebrada, mande uma foto para contato@torno.example em até 7 dias e enviamos outra sem custo.</p>
      <h2>Diferenças entre peças</h2>
      <p>Cada peça é feita à mão no torno. Pequenas variações de cor e de forma em relação às fotos fazem parte do processo e não são defeito.</p>
    </TextPage>
  );
}
