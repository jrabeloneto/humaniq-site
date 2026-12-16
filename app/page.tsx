import Cabecalho from "@/components/jornal/Cabecalho";
import CarreirasClientes from "@/components/jornal/CarreirasClientes";
import Diferenciais from "@/components/jornal/Diferenciais";
import Expediente from "@/components/jornal/Expediente";
import Frentes from "@/components/jornal/Frentes";
import Imprensa from "@/components/jornal/Imprensa";
import Manchete from "@/components/jornal/Manchete";
import MissaoVisaoValores from "@/components/jornal/MissaoVisaoValores";
import Perfis from "@/components/jornal/Perfis";
import QuemSomos from "@/components/jornal/QuemSomos";
import Rodape from "@/components/jornal/Rodape";
import { Container } from "@/components/jornal/ui";

export default function Home() {
  return (
    <Container>
      <Cabecalho />
      <main>
        <Manchete />
        <QuemSomos />
        <MissaoVisaoValores />
        <Diferenciais />
        <Frentes />
        <Perfis />
        <Imprensa />
        <Expediente />
        <CarreirasClientes />
      </main>
      <Rodape />
    </Container>
  );
}
