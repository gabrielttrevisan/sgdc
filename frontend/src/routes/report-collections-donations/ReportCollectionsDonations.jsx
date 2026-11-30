import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { DataGrid } from "../../components/data-grid/DataGrid.jsx";
import FilterButton from "../../components/filter-button/FilterButton.jsx";
import PrintButton from "../../components/print-button/PrintButton.jsx";
import CollectionDonationReportService from "../../service/CollectionDonationReportService.js";
import {
  formatDate,
  getDateRange,
} from "./date-range.js";

const reportService = {
  list: (filters) => CollectionDonationReportService.list(filters),
};

function formatPercentage(value) {
  return `${new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}%`;
}

export const ReportCollectionsDonations = WithAuthGuard(
  function ReportCollectionsDonations() {
    const navigate = useNavigate();
    const { state: historyState } = useLocation();
    const [dateRange] = useState(() => getDateRange(historyState));

    const columns = [
      {
        DataGridCell: ({ collectionsCount }) => <span>{collectionsCount}</span>,
        title: "Arrecadações",
        id: "collectionsCount",
      },
      {
        DataGridCell: ({ donationsCount }) => <span>{donationsCount}</span>,
        title: "Doações realizadas",
        id: "donationsCount",
      },
      {
        DataGridCell: ({ collectedQuantity }) => (
          <span>{collectedQuantity}</span>
        ),
        title: "Unidades arrecadadas",
        id: "collectedQuantity",
      },
      {
        DataGridCell: ({ donatedQuantity }) => <span>{donatedQuantity}</span>,
        title: "Unidades doadas",
        id: "donatedQuantity",
      },
      {
        DataGridCell: ({ donatedPercentage }) => (
          <span>{formatPercentage(donatedPercentage)}</span>
        ),
        title: "Doado sobre o arrecadado",
        id: "donatedPercentage",
      },
    ];

    return (
      <DataGrid
        columns={columns}
        resource="donation"
        paginatableService={reportService}
        singularName="resultado"
        pluralName="Relatório de arrecadações e doações"
        title={`Arrecadações e doações — ${formatDate(dateRange.startAt)} a ${formatDate(dateRange.endAt)}`}
        keyProp="startAt"
        noSearch
        emptyMessage="Nenhum resultado encontrado"
        getCustomFilter={() => dateRange}
      >
        <FilterButton
          onClick={() =>
            navigate("/relatorios/doacoes-x-arrecadações/filtro", {
              state: dateRange,
            })
          }
        />
        <PrintButton />
      </DataGrid>
    );
  },
);
