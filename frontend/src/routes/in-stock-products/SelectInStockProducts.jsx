import { useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc";
import { DataGridMultiSelect } from "../../components/data-grid/DataGridMultiSelect";
import InStockProductsService from "../../service/InStockProductsService";
import { AtoZIconDesc } from "../../components/icons/AtoZIconDesc";
import { AtoZIconAsc } from "../../components/icons/AtoZIconAsc";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden";
import { AddLargeIcon } from "../../components/icons/AddLargeIcon";
import getSafeListId from "../../store/list/getSafeListId";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

const InStockBatchesService = {
  list: (query) => InStockProductsService.listBatches(query),
};

export const SelectInStockProducts = WithAuthGuard(function SelectInStockProducts() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const listId = getSafeListId(state?.listId);
  const isDiscardSelection = state?.selectionType === "discard";
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "select-in-stock-products",
    getDataGridTourGuideOptions(actionsButtonRef, 4),
  );

  if (!listId || !state?.from) return <></>;

  return (
    <DataGridMultiSelect
      columns={[
        {
          DataGridCell: ({ name }) => <span>{name}</span>,
          title: "Produto",
          id: "name",
          sortable: true,
          sortKey: "name",
          sortType: ["asc", "desc"],
          SortIcon: ({ sortKey, state: sortState }) => (
            <>
              {sortState === "desc" ? (
                <AtoZIconDesc
                  style={sortKey === "name" ? undefined : { opacity: "0.4" }}
                />
              ) : (
                <AtoZIconAsc
                  style={sortKey === "name" ? undefined : { opacity: "0.4" }}
                />
              )}
              <VisuallyHidden>Ordenar por nome</VisuallyHidden>
            </>
          ),
        },
        {
          DataGridCell: ({ expiresAt }) => <span>{expiresAt}</span>,
          title: "Validade",
          id: "expiresAt",
        },
        {
          DataGridCell: ({ count }) => <span>{count}</span>,
          title: "Disponível",
          id: "count",
        },
        {
          DataGridCell: ({ roomName }) => <span>{roomName}</span>,
          title: "Sala",
          id: "roomName",
        },
      ]}
      paginatableService={InStockBatchesService}
      singularName="lote"
      pluralName="produtos em estoque"
      keyProp="id"
      sortKeyDefault="name"
      sortTypeDefault="asc"
      searchBoxPlaceholder="Buscar produtos em estoque..."
      listId={listId}
      title={
        isDiscardSelection
          ? "Selecionar produtos danificados"
          : "Selecionar produtos para doação"
      }
      afterLabel={<HelpButton onClick={start} />}
      actionsButtonRef={actionsButtonRef}
      searchBoxProps={registerStepEl({
        content: "Pesquise produtos em estoque pelo nome.",
        order: 1,
        title: "Busca",
      })}
      paginationInfoProps={registerStepEl({
        content: "Confira quantos produtos estão sendo exibidos e o total disponível.",
        order: 2,
        title: "Resultados",
      })}
      paginationProps={registerStepEl({
        content: "Use a paginação para navegar pelos produtos em estoque.",
        order: 3,
        title: "Paginação",
      })}
      firstActionButtonProps={registerStepEl({
        content: "Marque os lotes de produtos que deseja selecionar.",
        order: 4,
        title: "Seleção",
      })}
    >
      <button
        type="button"
        onClick={() => {
          const returnState = { ...state, listId };
          delete returnState.selectionType;
          navigate(state.from, { state: returnState });
        }}
        className="button-block --solid --primary"
        {...registerStepEl({
          content: isDiscardSelection
            ? "Confirme a seleção dos produtos danificados."
            : "Confirme a seleção dos produtos para doação.",
          order: 5,
          title: "Confirmar seleção",
        })}
      >
        <AddLargeIcon />
        <span>Selecionar</span>
      </button>
    </DataGridMultiSelect>
  );
});
