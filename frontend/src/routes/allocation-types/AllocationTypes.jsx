import { DataGrid } from "../../components/data-grid/DataGrid";
import { ShowIcon } from "../../components/icons/ShowIcon";
import { EditIcon } from "../../components/icons/EditIcon";
import { DeleteIcon } from "../../components/icons/DeleteIcon";
import { AtoZIconAsc } from "../../components/icons/AtoZIconAsc";
import { useRef } from "react";
import { SensitiveModal } from "../../components/sensitive-modal/SensitiveModal";
import { AddLargeIcon } from "../../components/icons/AddLargeIcon";
import { FormControllerProvider } from "../../components/form/context/FormControllerProvider";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden";
import Toast from "../../components/toast/ToastStorage";
import { AtoZIconDesc } from "../../components/icons/AtoZIconDesc";
import AllocationTypesService from "../../service/AllocationTypesService";
import { AllocationTypeFormModal } from "./components/allocation-type-form-modal/AllocationTypeFormModal";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Can } from "../../components/auth/Can.jsx";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

import "./AllocationTypes.css";

const DESCRIPTION_CLAMP_MAX = 36;

export const AllocationTypes = WithAuthGuard(() => {
  const dataGridRef = useRef(null);
  /** @type {import("react").RefObject<import("../../components/sensitive-modal/SensitiveModal").SensitiveModalRef>} */
  const modalRef = useRef(null);
  /** @type {import("react").RefObject<import("../../components/form/modal/FormModal").FormModalRef>} */
  const formModalRef = useRef(null);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "allocation-types",
    getDataGridTourGuideOptions(actionsButtonRef),
  );

  /** @type {import("../../components/data-grid/DataGrid").DataGridColumn<import("../../service/AllocationTypesService").AllocationType>[]} */
  const columns = [
    {
      DataGridCell: ({ name }) => <span>{name}</span>,
      title: "Nome",
      id: "name",
      className: "allocation-type__col --name",
      sortable: true,
      SortIcon: ({ sortKey, state }) => {
        const style = sortKey === "name" ? undefined : { opacity: "0.4" };

        return (
          <>
            {!state || state === "asc" ? (
              <AtoZIconAsc style={style} />
            ) : (
              <AtoZIconDesc style={style} />
            )}
            <VisuallyHidden>Ordenar por nome</VisuallyHidden>
          </>
        );
      },
      sortKey: "name",
      sortType: ["asc", "desc"],
    },
    {
      DataGridCell: ({ description }) => {
        if (description.length === 0) return <span>--</span>;

        const text =
          description.length > DESCRIPTION_CLAMP_MAX
            ? description.slice(0, DESCRIPTION_CLAMP_MAX + 1) + "..."
            : description;

        return <span>{text}</span>;
      },
      title: "Descrição",
      id: "description",
      className: "allocation-type__col --description",
    },
  ];

  return (
    <>
      <SensitiveModal ref={modalRef} showCloseButton>
        O tipo de alocação ainda irá existem e poderá ser recuperado. Dados
        vinculados também serão mantidos.
      </SensitiveModal>

      <FormControllerProvider>
        <AllocationTypeFormModal
          ref={formModalRef}
          onSubmit={{
            create: async (data) => {
              const response = await AllocationTypesService.create(data);

              if (response.data?.success) {
                dataGridRef.current?.update();
                formModalRef.current?.close();
                Toast.success("Tipo de alocação cadastrado com sucesso");

                return true;
              } else if (response.error) {
                Toast.error("Falha ao cadastrar tipo de alocação");
              }

              return false;
            },
            edit: async (data) => {
              const reponse = await AllocationTypesService.edit(data);

              if (reponse.data?.success) {
                dataGridRef.current?.update();
                formModalRef.current?.close();
                Toast.success("Tipo de alocação editado com sucesso");

                return true;
              } else if (reponse.error) {
                Toast.error("Falha ao editar tipo de alocação");
              }

              return false;
            },
          }}
        />
      </FormControllerProvider>

      <DataGrid
        ref={dataGridRef}
        columns={columns}
        resource="allocation_type"
        paginatableService={AllocationTypesService}
        singularName="tipo de alocação"
        pluralName="tipos de alocação"
        rowClassName="allocation-type__row"
        actionsCellClassName="allocation-type__col --actions"
        keyProp="id"
        sortKeyDefault="name"
        sortTypeDefault="asc"
        afterLabel={<HelpButton onClick={start} />}
        actionsButtonRef={actionsButtonRef}
        searchBoxProps={registerStepEl({
          content: "Pesquise tipos de alocação pelo nome ou pela descrição.",
          order: 1,
          title: "Busca",
        })}
        paginationInfoProps={registerStepEl({
          content: "Confira quantos tipos de alocação estão sendo exibidos e o total cadastrado.",
          order: 2,
          title: "Resultados",
        })}
        paginationProps={registerStepEl({
          content: "Use a paginação para navegar pelos tipos de alocação.",
          order: 3,
          title: "Paginação",
        })}
        firstActionButtonProps={registerStepEl({
          content: "Visualize, edite ou exclua um tipo de alocação nesta lista.",
          order: 4,
          title: "Ações",
        })}
        actionsConfig={[
          {
            type: "show",
            content: (
              <>
                <ShowIcon />
                <VisuallyHidden>Ver Tipo de Alocação</VisuallyHidden>
              </>
            ),
            onAction: async (_, target) => {
              formModalRef.current?.toggle(target, "show");
            },
          },
          {
            type: "edit",
            content: (
              <>
                <EditIcon />
                <span>Editar</span>
              </>
            ),
            onAction: async (_, target) => {
              formModalRef.current?.toggle(target);
            },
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
              const confirmed = await modalRef.current?.openAsync();

              if (confirmed) {
                const { data, error } = await AllocationTypesService.delete(
                  target.id,
                );

                if (data?.success) {
                  Toast.success("Tipo de alocação deletado com sucesso");
                  dataGridRef.current?.update();
                } else if (error?.message) Toast.error(error.message);
              }
            },
          },
        ]}
      >
        <Can resource="allocation_type" action="create">
          <button
            type="button"
            onClick={() => formModalRef.current?.toggle()}
            className="button-block --solid --btn-safe"
            {...registerStepEl({
              content: "Cadastre um novo tipo de alocação.",
              order: 5,
              title: "Cadastro",
            })}
          >
            <AddLargeIcon />

            <span>Cadastrar Tipo de Alocação</span>
          </button>
        </Can>
      </DataGrid>
    </>
  );
});
