import { DataGrid } from "../../components/data-grid/DataGrid";
import { ShowIcon } from "../../components/icons/ShowIcon";
import { EditIcon } from "../../components/icons/EditIcon";
import { DeleteIcon } from "../../components/icons/DeleteIcon";
import { AtoZIconAsc } from "../../components/icons/AtoZIconAsc";
import { AtoZIconDesc } from "../../components/icons/AtoZIconDesc";
import { DonateIcon } from "../../components/icons/DonateIcon";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { SensitiveModal } from "../../components/sensitive-modal/SensitiveModal";
import { AddLargeIcon } from "../../components/icons/AddLargeIcon";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden";
import Toast from "../../components/toast/ToastStorage";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Can } from "../../components/auth/Can.jsx";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";
import VolunteerService from "../../service/VolunteerService";
import AllocationsService from "../../service/AllocationsService";

export const Volunteers = WithAuthGuard(() => {
  const navigate = useNavigate();
  const dataGridRef = useRef(null);

  /** @type {import("react").RefObject<import("../../components/sensitive-modal/SensitiveModal").SensitiveModalRef>} */
  const modalRef = useRef(null);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "volunteers",
    getDataGridTourGuideOptions(actionsButtonRef),
  );

  /** @type {import("../../components/data-grid/DataGrid").DataGridColumn<import("../../service/VolunteerService").Volunteer>[]} */
  const columns = [
  {
    DataGridCell: ({ name }) => <span>{name}</span>,
    title: "Nome",
    id: "name",
    className: "volunteer__col --name",
    sortable: true,
    SortIcon: ({ sortKey, state }) => {
      const style =
        sortKey === "name" ? undefined : { opacity: "0.4" };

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
    DataGridCell: ({ nationalId }) => <>{nationalId}</>,
    title: "CPF",
    id: "national-id",
    className: "volunteer__col --national-id",
  },
  {
    DataGridCell: ({ phone }) => <>{phone}</>,
    title: "Telefone",
    id: "phone",
    className: "volunteer__col --phone",
  },
];

  return (
    <>
      <SensitiveModal ref={modalRef} showCloseButton>
        O voluntário ainda irá existir e poderá ser recuperado. Dados
        vinculados também serão mantidos.
      </SensitiveModal>

      <DataGrid
        ref={dataGridRef}
        columns={columns}
        resource="volunteer"
        paginatableService={VolunteerService}
        singularName="voluntário"
        pluralName="voluntários"
        rowClassName="volunteer__row"
        actionsCellClassName="volunteer__col --actions"
        keyProp="nationalId"
        sortKeyDefault="name"
        sortTypeDefault="asc"
        afterLabel={<HelpButton onClick={start} />}
        actionsButtonRef={actionsButtonRef}
        searchBoxProps={registerStepEl({
          content: "Pesquise voluntários pelo nome, CPF ou telefone.",
          order: 1,
          title: "Busca",
        })}
        paginationInfoProps={registerStepEl({
          content: "Confira quantos voluntários estão sendo exibidos e o total cadastrado.",
          order: 2,
          title: "Resultados",
        })}
        paginationProps={registerStepEl({
          content: "Use a paginação para navegar pelos voluntários.",
          order: 3,
          title: "Paginação",
        })}
        firstActionButtonProps={registerStepEl({
          content: "Visualize, edite, aloque ou exclua um voluntário nesta lista.",
          order: 4,
          title: "Ações",
        })}
        actionsConfig={[
          {
            type: "show",
            content: (
              <>
                <ShowIcon />
                <VisuallyHidden>Ver Voluntário</VisuallyHidden>
              </>
            ),
            onAction: (_type, target) => {
              navigate(`/voluntarios/${target.id}/visualizar`);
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
            onAction: (_type, target) => {
              navigate(`/voluntarios/${target.id}`);
            },
          },
          {
            type: "donate",
            permission: { resource: "volunteer", action: "create" },
            content: (
              <>
                <DonateIcon />
                <span>Alocar</span>
              </>
            ),
            onAction: async (_type, target) => {
              const { data, error } = await AllocationsService.getCurrent(
                target.id,
              );

              if (error?.message) {
                Toast.error(error.message);
                return;
              }

              if (data?.id) {
                navigate(`/alocacoes/${data.id}`);
              } else {
                navigate(`/alocacoes/voluntario/${target.id}`);
              }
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
                const { data, error } = await VolunteerService.delete(
                  target.id,
                );

                if (data?.success) {
                  Toast.success(
                    "Voluntário deletado com sucesso",
                  );

                  dataGridRef.current?.update();
                } else if (error?.message) {
                  Toast.error(error.message);
                }
              }
            },
          },
        ]}
      >
        <Can resource="volunteer" action="create">
          <button
            type="button"
            onClick={() => navigate("/voluntarios/cadastrar")}
            className="button-block --solid --btn-safe"
            {...registerStepEl({
              content: "Cadastre um novo voluntário.",
              order: 5,
              title: "Cadastro",
            })}
          >
            <AddLargeIcon />

            <span>Cadastrar Voluntário</span>
          </button>
        </Can>
      </DataGrid>
    </>
  );
});
