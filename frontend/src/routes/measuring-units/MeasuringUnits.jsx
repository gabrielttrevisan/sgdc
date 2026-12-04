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
import MeasuringUnitsService from "../../service/MeasuringTypesService";
import { MeasuringUnitFormModal } from "./components/measuring-unit-form-modal/MeasuringUnitFormModal";
import { useNavigate } from "react-router";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Can } from "../../components/auth/Can.jsx";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

import "./MeasuringUnits.css";

export const MeasuringUnits = WithAuthGuard(() => {
  const dataGridRef = useRef(null);
  /** @type {import("react").RefObject<import("../../components/sensitive-modal/SensitiveModal").SensitiveModalRef>} */
  const modalRef = useRef(null);
  /** @type {import("react").RefObject<import("../../components/form/modal/FormModal").FormModalRef>} */
  const formModalRef = useRef(null);

  const navigate = useNavigate();
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "measuring-units",
    getDataGridTourGuideOptions(actionsButtonRef),
  );

  /** @type {import("../../components/data-grid/DataGrid").DataGridColumn<import("../../service/MeasuringTypesService").AllocationType>[]} */
  const columns = [
    {
      DataGridCell: ({ name }) => <span>{name}</span>,
      title: "Nome",
      id: "name",
      className: "measuring-unit__col --name",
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
      DataGridCell: ({ symbol }) => <em>{symbol}</em>,
      title: "Abreviação/Símbolo",
      id: "symbol",
      className: "measuring-unit__col --symbol",
    },
  ];

  return (
    <>
      <SensitiveModal ref={modalRef} showCloseButton>
        A unidade ainda irá existir e poderá ser recuperada. Dados vinculados a
        ela também serão mantidos.
      </SensitiveModal>

      <FormControllerProvider>
        <MeasuringUnitFormModal
          ref={formModalRef}
          onSubmit={{
            create: async (data) => {
              const response = await MeasuringUnitsService.create(data);

              if (response.data?.success) {
                dataGridRef.current?.update();
                formModalRef.current?.close();
                Toast.success("Unidade de medida cadastrada com sucesso");

                return true;
              } else if (response.error) {
                Toast.error("Falha ao cadastrar unidade de medida");
              }

              return false;
            },
            edit: async (data) => {
              const reponse = await MeasuringUnitsService.edit(data);

              if (reponse.data?.success) {
                dataGridRef.current?.update();
                formModalRef.current?.close();
                Toast.success("Unidade de medida editada com sucesso");

                return true;
              } else if (reponse.error) {
                Toast.error("Falha ao editar unidade de medida");
              }

              return false;
            },
          }}
        />
      </FormControllerProvider>

      <DataGrid
        ref={dataGridRef}
        columns={columns}
        resource="measuring_unit"
        paginatableService={MeasuringUnitsService}
        singularName="unidade de medida"
        pluralName="unidades de medida"
        rowClassName="measuring-unit__row"
        actionsCellClassName="measuring-unit__col --actions"
        keyProp="id"
        sortKeyDefault="name"
        sortTypeDefault="asc"
        afterLabel={<HelpButton onClick={start} />}
        actionsButtonRef={actionsButtonRef}
        searchBoxProps={registerStepEl({
          content: "Pesquise unidades de medida pelo nome ou símbolo.",
          order: 1,
          title: "Busca",
        })}
        paginationInfoProps={registerStepEl({
          content: "Confira quantas unidades estão sendo exibidas e o total cadastrado.",
          order: 2,
          title: "Resultados",
        })}
        paginationProps={registerStepEl({
          content: "Use a paginação para navegar pelas unidades de medida.",
          order: 3,
          title: "Paginação",
        })}
        firstActionButtonProps={registerStepEl({
          content: "Visualize, edite ou exclua uma unidade de medida nesta lista.",
          order: 4,
          title: "Ações",
        })}
        actionsConfig={[
          {
            type: "show",
            content: (
              <>
                <ShowIcon />
                <VisuallyHidden>Ver Unidade de Medida</VisuallyHidden>
              </>
            ),
            onAction: async (_, target) => {
              navigate(`/unidades-de-medida/${target.id}/visualizar`);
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
              navigate("/unidades-de-medida/" + target.id);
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
                const { data, error } = await MeasuringUnitsService.delete(
                  target.id,
                );

                if (data?.success) {
                  Toast.success("Unidade de medida deletada com sucesso");
                  dataGridRef.current?.update();
                } else if (error?.message) Toast.error(error.message);
              }
            },
          },
        ]}
      >
        <Can resource="measuring_unit" action="create">
          <button
            type="button"
            onClick={() => navigate("/unidades-de-medida/cadastrar")}
            className="button-block --solid --btn-safe"
            {...registerStepEl({
              content: "Cadastre uma nova unidade de medida.",
              order: 5,
              title: "Cadastro",
            })}
          >
            <AddLargeIcon />

            <span>Cadastrar Unidade de Medida</span>
          </button>
        </Can>
      </DataGrid>
    </>
  );
});
