import { useLocation, useNavigate } from "react-router";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Form } from "../../components/form/Form.jsx";
import { FormControllerProvider } from "../../components/form/context/FormControllerProvider.jsx";
import { InputField } from "../../components/form/input-field/InputField.jsx";
import { FormModalCancelButton } from "../../components/form/modal/button/FormModalCancelButton.jsx";
import { FormModalSubmitButton } from "../../components/form/modal/button/FormModalSubmitButton.jsx";
import { FormBreadcrumbs } from "../../components/resource-form/FormBreadcrumbs.jsx";
import HelpButton from "../../components/help-button/HelpButton.jsx";
import useTourGuide from "../../hooks/useTourGuide.js";
import { getDateRange, isValidDate } from "./date-range.js";

function ReportCollectionsDonationsFilterFormContent() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const dateRange = getDateRange(state);
  const { start, registerStepEl } = useTourGuide(
    "report-collections-donations-filter-form",
  );

  const navigateToReport = (filters) =>
    navigate("/relatorios/doacoes-x-arrecadações", {
      state: filters,
    });

  return (
    <>
      <FormBreadcrumbs
        breadcrumbs={[
          {
            id: "collections-donations-report",
            name: "Relatório de arrecadações e doações",
          },
        ]}
        title={
          <>
            <span>Filtrar relatório</span>
            <HelpButton onClick={start} />
          </>
        }
      />
      <Form
        className="form-inline"
        onSubmit={async (data) => {
          navigateToReport({
            startAt: data.startAt,
            endAt: data.endAt,
          });
          return true;
        }}
        style={{ "--grid-columns": 2 }}
      >
        <InputField
          name="startAt"
          id="startAt"
          label="Data inicial"
          type="date"
          required
          defaultValue={dateRange.startAt}
          validate={(value) =>
            isValidDate(value) ? true : "Informe uma data inicial válida"
          }
          {...registerStepEl({
            content: "Escolha a primeira data do período do relatório.",
            order: 1,
            title: "Período",
          })}
        />
        <InputField
          name="endAt"
          id="endAt"
          label="Data final"
          type="date"
          required
          defaultValue={dateRange.endAt}
          validate={(value, formState) => {
            if (!isValidDate(value)) return "Informe uma data final válida";
            if (!isValidDate(formState.startAt))
              return "Informe uma data inicial válida";
            return value >= formState.startAt
              ? true
              : "A data final deve ser igual ou posterior à data inicial";
          }}
          {...registerStepEl({
            content:
              "Escolha a última data do período. Essa data também será considerada no relatório.",
            order: 2,
            title: "Período",
          })}
        />
        <footer>
          <FormModalCancelButton
            type="button"
            onClick={() => navigateToReport(dateRange)}
            className="button-block --outline --primary"
          >
            Cancelar
          </FormModalCancelButton>
          <FormModalSubmitButton
            {...registerStepEl({
              content: "Aplique as datas selecionadas para gerar o relatório.",
              order: 3,
              title: "Aplicar filtro",
            })}
          >
            <span>Filtrar</span>
          </FormModalSubmitButton>
        </footer>
      </Form>
    </>
  );
}

export const ReportCollectionsDonationsFilterForm = WithAuthGuard(function () {
  return (
    <FormControllerProvider>
      <ReportCollectionsDonationsFilterFormContent />
    </FormControllerProvider>
  );
});
