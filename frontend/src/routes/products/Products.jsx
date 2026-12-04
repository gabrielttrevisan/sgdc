import { useRef } from "react";
import { useNavigate } from "react-router";
import { DataGrid } from "../../components/data-grid/DataGrid";
import { ShowIcon } from "../../components/icons/ShowIcon";
import { EditIcon } from "../../components/icons/EditIcon";
import { DeleteIcon } from "../../components/icons/DeleteIcon";
import { AtoZIconAsc } from "../../components/icons/AtoZIconAsc";
import { AtoZIconDesc } from "../../components/icons/AtoZIconDesc";
import { AddLargeIcon } from "../../components/icons/AddLargeIcon";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden";
import { SensitiveModal } from "../../components/sensitive-modal/SensitiveModal";
import Toast from "../../components/toast/ToastStorage";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Can } from "../../components/auth/Can.jsx";
import ProductsService from "../../service/ProductsService";
import { SnowIcon } from "../../components/icons/SnowIcon.jsx";
import { ProductBadge } from "./components/ProductBadge.jsx";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

import "./css/products.css";

export default WithAuthGuard(function Products() {
  const navigate = useNavigate();
  const dataGridRef = useRef(null);
  const deleteModalRef = useRef(null);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "products",
    getDataGridTourGuideOptions(actionsButtonRef),
  );

  const columns = [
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
    {
      DataGridCell: ({
        needRefrigeration,
        isPerishable,
        measuringUnitSymbol,
      }) => (
        <div className="product-badges">
          {measuringUnitSymbol && (
            <ProductBadge className="--unit">
              POR <em>{measuringUnitSymbol}</em>
            </ProductBadge>
          )}
          {needRefrigeration && (
            <ProductBadge
              className="--ice"
              tooltipLabel="Precisa de Armanezamento Refrigerado"
            >
              <SnowIcon />
            </ProductBadge>
          )}

          {isPerishable && (
            <ProductBadge className="--perishable">Perecível</ProductBadge>
          )}
        </div>
      ),
      title: "Características",
      id: "refrigeration",
    },
  ];

  return (
    <>
      <SensitiveModal ref={deleteModalRef} showCloseButton>
        O produto será removido, mas poderá ser recuperado posteriormente.
      </SensitiveModal>

      <DataGrid
        ref={dataGridRef}
        columns={columns}
        resource="product"
        paginatableService={ProductsService}
        singularName="produto"
        pluralName="produtos"
        keyProp="id"
        sortKeyDefault="name"
        sortTypeDefault="asc"
        searchBoxPlaceholder="Buscar produtos..."
        afterLabel={<HelpButton onClick={start} />}
        actionsButtonRef={actionsButtonRef}
        searchBoxProps={registerStepEl({
          content: "Pesquise produtos pelo nome.",
          order: 1,
          title: "Busca",
        })}
        paginationInfoProps={registerStepEl({
          content: "Confira quantos produtos estão sendo exibidos e o total cadastrado.",
          order: 2,
          title: "Resultados",
        })}
        paginationProps={registerStepEl({
          content: "Use a paginação para navegar pelos produtos.",
          order: 3,
          title: "Paginação",
        })}
        firstActionButtonProps={registerStepEl({
          content: "Visualize, edite ou exclua um produto nesta lista.",
          order: 4,
          title: "Ações",
        })}
        actionsConfig={[
          {
            type: "show",
            content: (
              <>
                <ShowIcon />
                <VisuallyHidden>Ver produto</VisuallyHidden>
              </>
            ),
            onAction: (_type, target) =>
              navigate(`/produtos/${target.id}/visualizar`),
          },
          {
            type: "edit",
            content: (
              <>
                <EditIcon />
                <span>Editar</span>
              </>
            ),
            onAction: (_type, target) => navigate(`/produtos/${target.id}`),
          },
          {
            type: "delete",
            content: (
              <>
                <DeleteIcon />
                <span>Deletar</span>
              </>
            ),
            onAction: async (_type, target) => {
              if (!(await deleteModalRef.current?.openAsync())) return;

              const response = await ProductsService.delete(target.id);
              if (response.data?.success) {
                Toast.success("Produto deletado com sucesso");
                dataGridRef.current?.update();
              } else if (response.error?.message)
                Toast.error(response.error.message);
            },
          },
        ]}
      >
        <Can resource="product" action="create">
          <button
            type="button"
            onClick={() => navigate("/produtos/cadastrar")}
            className="button-block --solid --btn-safe"
            {...registerStepEl({
              content: "Cadastre um novo produto.",
              order: 5,
              title: "Cadastro",
            })}
          >
            <AddLargeIcon />
            <span>Cadastrar Produto</span>
          </button>
        </Can>
      </DataGrid>
    </>
  );
});
