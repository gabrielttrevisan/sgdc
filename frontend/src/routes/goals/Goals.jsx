import { useRef } from "react";
import { useNavigate } from "react-router";
import { DataGrid } from "../../components/data-grid/DataGrid";
import { ShowIcon } from "../../components/icons/ShowIcon";
import { AddLargeIcon } from "../../components/icons/AddLargeIcon";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Can } from "../../components/auth/Can.jsx";
import GoalsService from "../../service/GoalsService";

import "./Goals.css";
import formatDate from "../../lib/format/date.js";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

export const Goals = WithAuthGuard(() => {
  const navigate = useNavigate();
  const dataGridRef = useRef(null);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "goals",
    getDataGridTourGuideOptions(actionsButtonRef),
  );

  /** @type {import("../../components/data-grid/DataGrid").DataGridColumn<import("../../service/GoalsService").Goal>[]} */
  const columns = [
    {
      DataGridCell: ({ name }) => <span>{name}</span>,
      title: "Meta",
      id: "name",
      className: "goal__col --name",
    },
    {
      DataGridCell: ({ startAt }) => (
        <span>{formatDate(startAt, "Não Informado")}</span>
      ),
      title: "Início",
      id: "start",
      className: "goal__col",
    },
    {
      DataGridCell: ({ endAt }) => (
        <span>{formatDate(endAt, "Não Informado")}</span>
      ),
      title: "Término",
      id: "end",
      className: "goal__col",
    },
    {
      DataGridCell: ({ type }) => <span>{type || "Não Identificado"}</span>,
      title: "Tipo",
      id: "type",
      className: "goal__col",
    },
    {
      DataGridCell: ({ goal }) => <span>{goal}</span>,
      title: "Objetivo",
      id: "goal",
      className: "goal__col",
    },
    {
      DataGridCell: ({ percentage }) => <span>{percentage}</span>,
      title: "Atingimento",
      id: "percentage",
      className: "goal__col",
    },
  ];

  return (
    <DataGrid
      ref={dataGridRef}
      columns={columns}
      resource="product"
      paginatableService={GoalsService}
      singularName="meta"
      pluralName="Metas"
      rowClassName="goal__row"
      actionsCellClassName="goal__col --actions"
      keyProp="id"
      searchBoxPlaceholder="Buscar por nome ou descrição..."
      afterLabel={<HelpButton onClick={start} />}
      actionsButtonRef={actionsButtonRef}
      searchBoxProps={registerStepEl({
        content: "Pesquise metas pelo nome ou pela descrição.",
        order: 1,
        title: "Busca",
      })}
      paginationInfoProps={registerStepEl({
        content: "Confira quantas metas estão sendo exibidas e o total cadastrado.",
        order: 2,
        title: "Resultados",
      })}
      paginationProps={registerStepEl({
        content: "Use a paginação para navegar pelas metas.",
        order: 3,
        title: "Paginação",
      })}
      firstActionButtonProps={registerStepEl({
        content: "Abra os detalhes de uma meta.",
        order: 4,
        title: "Ação",
      })}
      actionsConfig={[
        {
          type: "show",
          content: (
            <>
              <ShowIcon />
              <VisuallyHidden>Visualizar meta</VisuallyHidden>
            </>
          ),
          onAction: (_type, target) => {
            navigate(`/metas/${target.id}/visualizar`);
          },
        },
      ]}
    >
      <Can resource="product" action="create">
        <button
          type="button"
          onClick={() => navigate("/metas/cadastrar")}
          className="button-block --solid --btn-safe"
          {...registerStepEl({
            content: "Cadastre uma nova meta.",
            order: 5,
            title: "Cadastro",
          })}
        >
          <AddLargeIcon />
          <span>Cadastrar Meta</span>
        </button>
      </Can>
    </DataGrid>
  );
});
