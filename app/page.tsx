import Cabecalho from "@/components/jornal/Cabecalho";
import CarreirasClientes from "@/components/jornal/CarreirasClientes";
import {
  ChamadaDiferenciais,
  ChamadaEquipe,
  ChamadaFrentes,
  ChamadaSobre,
} from "@/components/jornal/Chamadas";
import Imprensa from "@/components/jornal/Imprensa";
import Manchete from "@/components/jornal/Manchete";
import Rodape from "@/components/jornal/Rodape";
import { Container } from "@/components/jornal/ui";

/* Home curta: manchete e chamadas que levam a cada página. */
export default function Home() {
  return (
    <Container>
      <Cabecalho />
      <main>
        <Manchete />
        <ChamadaSobre />
        <ChamadaFrentes />
        <ChamadaDiferenciais />
        <ChamadaEquipe />
        <Imprensa />
        <CarreirasClientes />
      </main>
      <Rodape />
    </Container>
  );
}
