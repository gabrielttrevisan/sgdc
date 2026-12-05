import { useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { DataGridMultiSelect } from "../../components/data-grid/DataGridMultiSelect.jsx";
import VolunteerService from "../../service/VolunteerService.js";
import getSafeListId from "../../store/list/getSafeListId.js";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import getDataGridTourGuideOptions from "../../hooks/getDataGridTourGuideOptions.js";

export const SelectVolunteers = WithAuthGuard(function SelectVolunteers() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const listId = getSafeListId(state?.listId);
  const actionsButtonRef = useRef(null);
  const { start, registerStepEl } = useTourGuide(
    "select-volunteers",
    getDataGridTourGuideOptions(actionsButtonRef, 4),
  );

  if (!listId || !state?.from) return <></>;

  return (
    <DataGridMultiSelect
      columns={[
        {
          DataGridCell: ({ name }) => <span>{name}</span>,
          title: "Nome",
          id: "name",
        },
        {
          DataGridCell: ({ phone }) => <span>{phone}</span>,
          title: "Telefone",
          id: "phone",
        },
      ]}
      paginatableService={VolunteerService}
      singularName="voluntário"
      pluralName="voluntários"
      keyProp="id"
      searchBoxPlaceholder="Buscar voluntários..."
      listId={listId}
      title="Selecionar voluntários envolvidos"
      afterLabel={<HelpButton onClick={start} />}
      actionsButtonRef={actionsButtonRef}
      searchBoxProps={registerStepEl({
        content: "Pesquise voluntários pelo nome ou telefone.",
        order: 1,
        title: "Busca",
      })}
      paginationInfoProps={registerStepEl({
        content: "Confira quantos voluntários estão sendo exibidos e o total encontrado.",
        order: 2,
        title: "Resultados",
      })}
      paginationProps={registerStepEl({
        content: "Use a paginação para navegar pelos voluntários.",
        order: 3,
        title: "Paginação",
      })}
      firstActionButtonProps={registerStepEl({
        content: "Marque os voluntários envolvidos no descarte.",
        order: 4,
        title: "Seleção",
      })}
    >
      <button
        type="button"
        onClick={() => navigate(state.from, { state: { ...state, listId } })}
        className="button-block --solid --primary"
        {...registerStepEl({
          content: "Confirme a seleção para retornar ao descarte.",
          order: 5,
          title: "Confirmar seleção",
        })}
      >
        <span>Selecionar</span>
      </button>
    </DataGridMultiSelect>
  );
});
