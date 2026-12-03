import { useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc";
import { DataGridMultiSelect } from "../../components/data-grid/DataGridMultiSelect";
import ProductsService from "../../service/ProductsService";
import { AtoZIconDesc } from "../../components/icons/AtoZIconDesc";
import { AtoZIconAsc } from "../../components/icons/AtoZIconAsc";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden";
import { AddLargeIcon } from "../../components/icons/AddLargeIcon";
import getSafeListId from "../../store/list/getSafeListId";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

export const SelectProducts = WithAuthGuard(function SelectProducts() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const listId = getSafeListId(state.listId);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "select-products",
    getDataGridTourGuideOptions(actionsButtonRef, 4),
  );

  if (!listId || !state.from) return <></>;

  const handleClick = () => {
    navigate(state.from, { state: { ...state, listId } });
  };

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
          SortIcon: ({ sortKey, state }) => (
            <>
              {state === "desc" ? (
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
      ]}
      paginatableService={ProductsService}
      singularName="produto"
      pluralName="produtos"
      keyProp="id"
      sortKeyDefault="name"
      sortTypeDefault="asc"
      searchBoxPlaceholder="Buscar produtos..."
      listId={listId}
      title={"Selecionar Produtos para Arrecadação"}
      afterLabel={<HelpButton onClick={start} />}
      actionsButtonRef={actionsButtonRef}
      searchBoxProps={registerStepEl({
        content: "Pesquise produtos pelo nome.",
        order: 1,
        title: "Busca",
      })}
      paginationInfoProps={registerStepEl({
        content: "Confira quantos produtos estão sendo exibidos e o total encontrado.",
        order: 2,
        title: "Resultados",
      })}
      paginationProps={registerStepEl({
        content: "Use a paginação para navegar pelos produtos disponíveis.",
        order: 3,
        title: "Paginação",
      })}
      firstActionButtonProps={registerStepEl({
        content: "Marque os produtos que deseja incluir na arrecadação.",
        order: 4,
        title: "Seleção",
      })}
    >
      <button
        type="button"
        onClick={handleClick}
        className="button-block --solid"
        {...registerStepEl({
          content: "Confirme a seleção para retornar à arrecadação.",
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
