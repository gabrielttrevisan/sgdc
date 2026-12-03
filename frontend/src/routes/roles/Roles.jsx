import { DataGrid } from "../../components/data-grid/DataGrid";
import { AtoZIconAsc } from "../../components/icons/AtoZIconAsc";
import { AtoZIconDesc } from "../../components/icons/AtoZIconDesc";
import { EditIcon } from "../../components/icons/EditIcon";
import { ShowIcon } from "../../components/icons/ShowIcon";
import { VisuallyHidden } from "../../components/accessibility/visually-hidden/VisuallyHidden";
import { AddLargeIcon } from "../../components/icons/AddLargeIcon";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Can } from "../../components/auth/Can.jsx";
import RolesService from "../../service/RolesService";
import { useNavigate } from "react-router";
import { useRef } from "react";
import { SensitiveModal } from "../../components/sensitive-modal/SensitiveModal";
import Toast from "../../components/toast/ToastStorage";
import { LargeCloseIcon } from "../../components/icons/LargeCloseIcon.jsx";
import { CheckIcon } from "../../components/icons/CheckIcon.jsx";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

const DESCRIPTION_CLAMP_MAX = 36;

export const Roles = WithAuthGuard(() => {
  const navigate = useNavigate();
  const dataGridRef = useRef(null);
  const modalRef = useRef(null);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "roles",
    getDataGridTourGuideOptions(actionsButtonRef),
  );

  const columns = [
    {
      DataGridCell: ({ name }) => <span>{name}</span>,
      title: "Título",
      id: "name",
      className: "roles__col --name",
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
            <VisuallyHidden>Ordenar por título</VisuallyHidden>
          </>
        );
      },
      sortKey: "name",
      sortType: ["asc", "desc"],
    },
    {
      DataGridCell: ({ description }) => {
        if (!description) return <span>--</span>;

        return (
          <span>
            {description.length > DESCRIPTION_CLAMP_MAX
              ? `${description.slice(0, DESCRIPTION_CLAMP_MAX + 1)}...`
              : description}
          </span>
        );
      },
      title: "Descrição",
      id: "description",
      className: "roles__col --description",
    },
    {
      DataGridCell: ({ isActive }) => (
        <span
          className={`user__is-active-badge ${isActive ? "--active" : "--inactive"}`}
        >
          <VisuallyHidden>Nível de acesso está ativo: </VisuallyHidden>
          {isActive ? "ATIVO" : "INATIVO"}
        </span>
      ),
      title: "Status",
      id: "is-active",
      className: "users__col --is-active",
    },
  ];

  return (
    <>
      <SensitiveModal
        ref={modalRef}
        showCloseButton
        confirmLabel="Desativar mesmo assim"
        title="Deseja realmente desativar esse nível de acesso?"
      >
        Não será possível mais vinculá-lo a novos usuários, porém usuários
        vinculados a ele ainda permanecerão com este nivel de acesso.
        <br />
        Usuários com nível de acesso inativo não conseguirão mais logar no
        sistema.
        <br />É possível reativá-lo a qualquer momento.
      </SensitiveModal>

      <DataGrid
        ref={dataGridRef}
        columns={columns}
        resource="role"
        paginatableService={RolesService}
        singularName="nível de acesso"
        pluralName="níveis de acesso"
        rowClassName="roles__row"
        actionsCellClassName="roles__col --actions"
        keyProp="id"
        sortKeyDefault="name"
        sortTypeDefault="asc"
        afterLabel={<HelpButton onClick={start} />}
        actionsButtonRef={actionsButtonRef}
        searchBoxProps={registerStepEl({
          content: "Pesquise níveis de acesso pelo título ou pela descrição.",
          order: 1,
          title: "Busca",
        })}
        paginationInfoProps={registerStepEl({
          content: "Confira quantos níveis de acesso estão sendo exibidos e o total cadastrado.",
          order: 2,
          title: "Resultados",
        })}
        paginationProps={registerStepEl({
          content: "Use a paginação para navegar pelos níveis de acesso.",
          order: 3,
          title: "Paginação",
        })}
        firstActionButtonProps={registerStepEl({
          content: "Visualize, edite, desative ou reative um nível de acesso nesta lista.",
          order: 4,
          title: "Ações",
        })}
        actionsConfig={[
          {
            type: "show",
            content: (
              <>
                <ShowIcon />
                <VisuallyHidden>Ver nível de acesso</VisuallyHidden>
              </>
            ),
            onAction: async (_, target) => {
              navigate(`/niveis-de-acesso/${target.id}/visualizar`);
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
              navigate(`/niveis-de-acesso/${target.id}`);
            },
          },
          {
            type: "deactivate",
            content: (
              <>
                <LargeCloseIcon size="12px" />
                <span>Desativar</span>
              </>
            ),
            onAction: async (_, target) => {
              const confirmed = await modalRef.current?.openAsync();

              if (!confirmed) return;

              const { data, error } = await RolesService.delete(target.id);

              if (data?.success) {
                Toast.success("Nível de acesso deletado com sucesso");
                dataGridRef.current?.update();
              } else if (error) {
                Toast.error(error.issues?.[0]?.description ?? error.message);
              }
            },
            shouldRender: (target) => target.isActive,
          },
          {
            type: "restore",
            content: (
              <>
                <CheckIcon />
                <span>Reativar</span>
              </>
            ),
            onAction: async (_, target) => {
              const response = await RolesService.restore(target.id);

              if (response.data?.success) {
                Toast.success("Nível de acesso reativado com sucesso");
                dataGridRef.current?.update();
              } else {
                Toast.error(
                  response.error?.issues?.[0]?.description ??
                    response.error?.message ??
                    "Não foi possível reativar nível de acesso",
                );
              }
            },
            shouldRender: (target) => !target.isActive,
          },
        ]}
      >
        <Can resource="role" action="create">
          <button
            type="button"
            onClick={() => navigate("/niveis-de-acesso/cadastrar")}
            className="button-block --solid --btn-safe"
            {...registerStepEl({
              content: "Cadastre um novo nível de acesso.",
              order: 5,
              title: "Cadastro",
            })}
          >
            <AddLargeIcon />
            <span>Cadastrar Nível de Acesso</span>
          </button>
        </Can>
      </DataGrid>
    </>
  );
});
