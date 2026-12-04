import { DataGrid } from "../../components/data-grid/DataGrid";
import { ShowIcon } from "../../components/icons/ShowIcon";
import { EditIcon } from "../../components/icons/EditIcon";
import { DeleteIcon } from "../../components/icons/DeleteIcon";
import { SurveyIcon } from "../../components/icons/SurveyIcon";
import { AtoZIconAsc } from "../../components/icons/AtoZIconAsc";
import { useRef } from "react";
import { SensitiveModal } from "../../components/sensitive-modal/SensitiveModal";
import { AddLargeIcon } from "../../components/icons/AddLargeIcon";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden";
import Toast from "../../components/toast/ToastStorage";
import { AtoZIconDesc } from "../../components/icons/AtoZIconDesc";
import FamiliesService from "../../service/FamiliesService";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Can } from "../../components/auth/Can.jsx";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";
import { useNavigate } from "react-router";

import "./Families.css";

export const Families = WithAuthGuard(() => {
  const navigate = useNavigate();
  const dataGridRef = useRef(null);
  /** @type {import("react").RefObject<import("../../components/sensitive-modal/SensitiveModal").SensitiveModalRef>} */
  const modalRef = useRef(null);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "families",
    getDataGridTourGuideOptions(actionsButtonRef),
  );
  /** @type {import("../../components/data-grid/DataGrid").DataGridColumn<import("../../service/FamiliesService").Family>[]} */
  const columns = [
    {
      DataGridCell: ({ id }) => <>#{id}</>,
      title: "ID",
      id: "national-id",
      className: "family__col --id",
    },
    {
      DataGridCell: ({ name }) => <span>{name.replace(/-+/i, " ")}</span>,
      title: "Nome",
      id: "name",
      className: "family__col --name",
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
      DataGridCell: ({ participants }) => {
        const [first, second, ...rest] = participants;
        const firstTwo = [first, second];

        const firstNames = firstTwo
          .map(
            (participant) =>
              `<span class="participant">${participant.name.split(" ")[0]}</span>`,
          )
          .join(rest.length === 0 ? " e " : ", ");
        const count = rest.length === 0 ? "" : `, +${rest.length}`;

        return (
          <>
            <span dangerouslySetInnerHTML={{ __html: firstNames }} />
            {count}
          </>
        );
      },
      title: "Membros",
      id: "participants",
      className: "family__col --participants",
    },
  ];

  return (
    <>
      <SensitiveModal ref={modalRef} showCloseButton>
        A família ainda irá existir e poderá ser recuperada. Dados vinculados
        também serão mantidos.
      </SensitiveModal>

      <DataGrid
        ref={dataGridRef}
        columns={columns}
        resource="family"
        paginatableService={FamiliesService}
        singularName="família"
        pluralName="famílias"
        rowClassName="family__row"
        actionsCellClassName="family__col --actions"
        keyProp="id"
        sortKeyDefault="name"
        sortTypeDefault="asc"
        afterLabel={<HelpButton onClick={start} />}
        actionsButtonRef={actionsButtonRef}
        searchBoxProps={registerStepEl({
          content: "Pesquise famílias pelo nome ou pelos dados dos membros.",
          order: 1,
          title: "Busca",
        })}
        paginationInfoProps={registerStepEl({
          content: "Confira quantas famílias estão sendo exibidas e o total cadastrado.",
          order: 2,
          title: "Resultados",
        })}
        paginationProps={registerStepEl({
          content: "Use a paginação para navegar pelas famílias.",
          order: 3,
          title: "Paginação",
        })}
        firstActionButtonProps={registerStepEl({
          content: "Visualize, edite, atenda ou exclua uma família nesta lista.",
          order: 4,
          title: "Ações",
        })}
        actionsConfig={[
          {
            type: "show",
            content: (
              <>
                <ShowIcon />
                <VisuallyHidden>Ver Família</VisuallyHidden>
              </>
            ),
            onAction: async (_type, target) => {
              if (target) {
                navigate(`/familias/${target.id}/visualizar`);
              } else {
                Toast.error("Erro inesperado");
              }
            },
          },
          {
            type: "edit",
            content: (
              <>
                <EditIcon />
              </>
            ),
            tooltip: "Editar Família",
            onAction: async (_type, target) => {
              if (target) {
                navigate(`/familias/${target.id}`);
              } else {
                Toast.error("Erro inesperado");
              }
            },
          },
          {
            type: "attendance",
            content: (
              <>
                <SurveyIcon />
                <span>Atender</span>
              </>
            ),
            onAction: async (_type, target) => {
              if (target) {
                navigate(`/atendimentos/cadastrar/${target.id}`);
              } else {
                Toast.error("Erro inesperado");
              }
            },
            shouldRender: (target) => !target.hasOpenAttendance,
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
                const { data, error } = await FamiliesService.delete(target.id);

                if (data?.success) {
                  Toast.success("Família deletada com sucesso");
                  dataGridRef.current?.update();
                } else if (error) {
                  Toast.error(
                    error.issues?.find(
                      ({ code }) => code === "FAMILY_HAS_OPEN_ATTENDANCE",
                    )?.description ??
                      error.issues?.[0]?.description ??
                      error.message ??
                      "Não foi possível excluir a família",
                  );
                }
              }
            },
          },
        ]}
      >
        <Can resource="family" action="create">
          <button
            type="button"
            onClick={() => navigate("/familias/cadastrar")}
            className="button-block --solid --btn-safe"
            {...registerStepEl({
              content: "Cadastre uma nova família.",
              order: 5,
              title: "Cadastro",
            })}
          >
            <AddLargeIcon />

            <span>Cadastrar Família</span>
          </button>
        </Can>
      </DataGrid>
    </>
  );
});
