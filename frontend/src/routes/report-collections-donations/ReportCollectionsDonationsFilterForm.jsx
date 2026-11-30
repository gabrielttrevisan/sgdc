import { useLocation, useNavigate } from "react-router";
import { WithAuthGuard } from "../../components/auth/WithAuthGuard.hoc.jsx";
import { Form } from "../../components/form/Form.jsx";
import { FormControllerProvider } from "../../components/form/context/FormControllerProvider.jsx";
import { InputField } from "../../components/form/input-field/InputField.jsx";
import { FormModalCancelButton } from "../../components/form/modal/button/FormModalCancelButton.jsx";
import { FormModalSubmitButton } from "../../components/form/modal/button/FormModalSubmitButton.jsx";
import { FormBreadcrumbs } from "../../components/resource-form/FormBreadcrumbs.jsx";
import { getDateRange, isValidDate } from "./date-range.js";

function ReportCollectionsDonationsFilterFormContent() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const dateRange = getDateRange(state);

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
        title="Filtrar relatório"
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
        />
        <footer>
          <FormModalCancelButton
            type="button"
            onClick={() => navigateToReport(dateRange)}
            className="button-block --outline --primary"
          >
            Cancelar
          </FormModalCancelButton>
          <FormModalSubmitButton>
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
