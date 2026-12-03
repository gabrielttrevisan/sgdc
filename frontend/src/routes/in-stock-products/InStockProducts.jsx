import { useRef } from "react";
import { DataGrid } from "../../components/data-grid/DataGrid";
import { ShowIcon } from "../../components/icons/ShowIcon";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import InStockProductsService from "../../service/InStockProductsService";
import { useNavigate } from "react-router";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

export const InStockProducts = WithAuthGuard(function InStockProductsPage() {
  const navigate = useNavigate();
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "in-stock-products",
    getDataGridTourGuideOptions(actionsButtonRef),
  );
  const columns = [
    {
      DataGridCell: ({ name }) => <span>{name}</span>,
      title: "Nome do produto",
      id: "name",
    },
    {
      DataGridCell: ({ expiresAt }) => <span>{expiresAt}</span>,
      title: "Data de vencimento",
      id: "expiresAt",
    },
    {
      DataGridCell: ({ count }) => <span>{count}</span>,
      title: "Quantidade em estoque",
      id: "count",
    },
  ];

  return (
    <DataGrid
      columns={columns}
      resource="product"
      paginatableService={InStockProductsService}
      singularName="produto em estoque"
      pluralName="produtos em estoque"
      keyProp="id"
      searchBoxPlaceholder="Buscar produtos em estoque..."
      afterLabel={<HelpButton onClick={start} />}
      actionsButtonRef={actionsButtonRef}
      searchBoxProps={registerStepEl({
        content: "Pesquise produtos em estoque pelo nome.",
        order: 1,
        title: "Busca",
      })}
      paginationInfoProps={registerStepEl({
        content: "Confira quantos produtos estão sendo exibidos e o total em estoque.",
        order: 2,
        title: "Resultados",
      })}
      paginationProps={registerStepEl({
        content: "Use a paginação para navegar pelos produtos em estoque.",
        order: 3,
        title: "Paginação",
      })}
      firstActionButtonProps={registerStepEl({
        content: "Abra os detalhes do produto em estoque.",
        order: 4,
        title: "Ação",
      })}
      actionsConfig={[
        {
          type: "show",
          content: (
            <>
              <ShowIcon />
              <VisuallyHidden>Ver produto em estoque</VisuallyHidden>
            </>
          ),
          onAction: (_type, target) =>
            navigate(`/produtos-em-estoque/${target.id}/visualizar`),
        },
      ]}
    />
  );
});
