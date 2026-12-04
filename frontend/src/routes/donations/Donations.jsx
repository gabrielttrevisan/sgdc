import { useRef } from "react";
import { useNavigate } from "react-router";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden.jsx";
import { DataGrid } from "../../components/data-grid/DataGrid.jsx";
import { ShowIcon } from "../../components/icons/ShowIcon.jsx";
import DonationsService from "../../service/DonationsService.js";
import formatName from "../../lib/format/name.js";
import formatDate from "../../lib/format/date.js";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

export const Donations = WithAuthGuard(function Donations() {
  const navigate = useNavigate();
  const dataGridRef = useRef(null);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "donations",
    getDataGridTourGuideOptions(actionsButtonRef),
  );

  const columns = [
    {
      DataGridCell: ({ beneficiary }) => (
        <span title={beneficiary.name}>{formatName(beneficiary.name)}</span>
      ),
      title: "Beneficiário",
      id: "beneficiary",
    },
    {
      DataGridCell: ({ createdAt }) => <span>{formatDate(createdAt)}</span>,
      title: "Data",
      id: "createdAt",
    },
    {
      DataGridCell: ({ isCancelled }) => (
        <span>{isCancelled ? "Cancelada" : "Ativa"}</span>
      ),
      title: "Situação",
      id: "status",
    },
  ];

  return (
    <DataGrid
      ref={dataGridRef}
      columns={columns}
      resource="donation"
      paginatableService={DonationsService}
      singularName="doação"
      pluralName="doações"
      keyProp="id"
      actionsCellClassName="donation__col --actions"
      afterLabel={<HelpButton onClick={start} />}
      actionsButtonRef={actionsButtonRef}
      searchBoxProps={registerStepEl({
        content: "Pesquise doações pelo nome do beneficiário.",
        order: 1,
        title: "Busca",
      })}
      paginationInfoProps={registerStepEl({
        content: "Confira quantas doações estão sendo exibidas e o total cadastrado.",
        order: 2,
        title: "Resultados",
      })}
      paginationProps={registerStepEl({
        content: "Use a paginação para navegar pelas doações.",
        order: 3,
        title: "Paginação",
      })}
      firstActionButtonProps={registerStepEl({
        content: "Abra os detalhes de uma doação.",
        order: 4,
        title: "Ação",
      })}
      actionsConfig={[
        {
          type: "show",
          content: (
            <>
              <ShowIcon />
              <VisuallyHidden>Ver doação</VisuallyHidden>
            </>
          ),
          onAction: (_, target) => navigate(`/doacoes/${target.id}/visualizar`),
          tooltip: "Visualizar doação",
        },
      ]}
    />
  );
});
