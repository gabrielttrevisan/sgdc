import { useRef } from "react";
import { useNavigate } from "react-router";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Can } from "../../components/auth/Can.jsx";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden.jsx";
import { DataGrid } from "../../components/data-grid/DataGrid.jsx";
import { ShowIcon } from "../../components/icons/ShowIcon.jsx";
import { AddLargeIcon } from "../../components/icons/AddLargeIcon.jsx";
import DiscardsService from "../../service/DiscardsService.js";
import formatDate from "../../lib/format/date.js";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

export const Discards = WithAuthGuard(function Discards() {
  const navigate = useNavigate();
  const dataGridRef = useRef(null);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "discards",
    getDataGridTourGuideOptions(actionsButtonRef),
  );

  const columns = [
    {
      DataGridCell: ({ details }) => <span title={details}>{details}</span>,
      title: "Motivo/Descrição",
      id: "details",
    },
    {
      DataGridCell: ({ createdAt }) => <span>{formatDate(createdAt)}</span>,
      title: "Data",
      id: "createdAt",
    },
    {
      DataGridCell: ({ productsDiscarded }) => <span>{productsDiscarded}</span>,
      title: "Produtos descartados",
      id: "productsDiscarded",
    },
    {
      DataGridCell: ({ createdBy }) => <span>{createdBy.name}</span>,
      title: "Registrado por",
      id: "createdBy",
    },
  ];

  return (
    <DataGrid
      ref={dataGridRef}
      columns={columns}
      resource="discard"
      paginatableService={DiscardsService}
      singularName="descarte"
      pluralName="descartes"
      keyProp="id"
      actionsCellClassName="discard__col --actions"
      searchBoxPlaceholder="Buscar por motivo, produto ou voluntário..."
      afterLabel={<HelpButton onClick={start} />}
      actionsButtonRef={actionsButtonRef}
      searchBoxProps={registerStepEl({
        content: "Pesquise descartes pelo motivo, produto ou voluntário.",
        order: 1,
        title: "Busca",
      })}
      paginationInfoProps={registerStepEl({
        content: "Confira quantos descartes estão sendo exibidos e o total cadastrado.",
        order: 2,
        title: "Resultados",
      })}
      paginationProps={registerStepEl({
        content: "Use a paginação para navegar pelos descartes.",
        order: 3,
        title: "Paginação",
      })}
      firstActionButtonProps={registerStepEl({
        content: "Abra os detalhes de um descarte.",
        order: 4,
        title: "Ação",
      })}
      actionsConfig={[
        {
          type: "show",
          content: (
            <>
              <ShowIcon />
              <VisuallyHidden>Ver descarte</VisuallyHidden>
            </>
          ),
          onAction: (_, target) =>
            navigate(`/descartes/${target.id}/visualizar`),
          tooltip: "Visualizar descarte",
        },
      ]}
    >
      <Can resource="discard" action="create">
        <button
          type="button"
          onClick={() => navigate("/descartes/cadastrar")}
          className="button-block --solid --btn-safe"
          {...registerStepEl({
            content: "Registre um novo descarte.",
            order: 5,
            title: "Cadastro",
          })}
        >
          <AddLargeIcon />
          <span>Registrar descarte</span>
        </button>
      </Can>
    </DataGrid>
  );
});
