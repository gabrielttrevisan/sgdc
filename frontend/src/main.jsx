import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { Layout } from "./components/layout/Layout.jsx";
import { Volunteers } from "./routes/Volunteers/Volunteers.jsx";
import { Beneficiaries } from "./routes/beneficiaries/Beneficiaries.jsx";
import BeneficiaryForm from "./routes/beneficiaries/BeneficiaryForm.jsx";
import BeneficiaryDetails from "./routes/beneficiaries/BeneficiaryDetails.jsx";
import Salas from "./routes/RF_B5/Salas.jsx";
import SalaForm from "./routes/RF_B5/SalaForm.jsx";
import App from "./components/App.jsx";
import { MatchMediaProvider } from "./components/media-query/MatchMediaProvider.jsx";
import { AllocationTypes } from "./routes/allocation-types/AllocationTypes.jsx";
import { MeasuringUnits } from "./routes/measuring-units/MeasuringUnits.jsx";
import Products from "./routes/products/Products.jsx";
import ProductForm from "./routes/products/ProductForm.jsx";
import ProductDetails from "./routes/products/ProductDetails.jsx";
import { Families } from "./routes/families/Families.jsx";
import FamilyForm from "./routes/families/FamilyForm.jsx";
import FamilyDetails from "./routes/families/FamilyDetails.jsx";
import MeasuringUnitsForm from "./routes/measuring-units/MeasuringUnitsForm.jsx";
import MeasuringUnitsDetails from "./routes/measuring-units/MeasuringUnitsDetails.jsx";
import SignInForm from "./routes/auth/SignIn.jsx";
import ResetPasswordForm from "./routes/auth/ResetPassword.jsx";
import { AuthGuard } from "./components/auth/AuthGuard.jsx";
import { NotFoundPage } from "./routes/not-found/NotFoundPage.jsx";
import { Users } from "./routes/users/Users.jsx";
import CreateUsersForm from "./routes/users/CreateUsersForm.jsx";
import EditUserForm from "./routes/users/EditUserForm.jsx";
import UserDetailsForm from "./routes/users/UserDetailsForm.jsx";
import { Roles } from "./routes/roles/Roles.jsx";
import RolesForm from "./routes/roles/RolesForm.jsx";
import RoleDetailsForm from "./routes/roles/RoleDetailsForm.jsx";
import { ErrorBoundary } from "./components/error-boundary/ErrorBoundary.jsx";
import CreateVolunteerForm from "./routes/Volunteers/VolunteerForm.jsx";
import EditVolunteerForm from "./routes/Volunteers/VolunteerForm.jsx";
import VolunteerDetailsForm from "./routes/Volunteers/VolunteersDetails.jsx";
import { Arrecadacoes } from "./routes/arrecadacoes/Arrecadacoes.jsx";
import { Bills } from "./routes/bills/Bills.jsx";
import CreateBillForm from "./routes/bills/CreateBillForm.jsx";
import CancelBillForm from "./routes/bills/CancelBillForm.jsx";
import ShowBillForm from "./routes/bills/ShowBillForm.jsx";
import { Allocations } from "./routes/allocations/Allocations.jsx";
import AllocationForm from "./routes/allocations/AllocationForm.jsx";
import AllocationDetails from "./routes/allocations/AllocationDetails.jsx";
import PayBillForm from "./routes/bills/PayBillForm.jsx";
import { InStockProducts } from "./routes/in-stock-products/InStockProducts.jsx";
import { InStockProductDetails } from "./routes/in-stock-products/InStockProductDetails.jsx";
import { ToastTray } from "./components/toast/ToastTray.jsx";
import { SelectProducts } from "./routes/products/SelectProducts.jsx";
import AttendanceForm from "./routes/attendance/AttendanceForm.jsx";
import { Attendances } from "./routes/attendance/Attendances.jsx";
import AttendanceDetails from "./routes/attendance/AttendanceDetails.jsx";
import EditAttendanceForm from "./routes/attendance/EditAttendanceForm.jsx";
import CancelAttendanceForm from "./routes/attendance/CancelAttendanceForm.jsx";
import DonationForm from "./routes/donations/DonationForm.jsx";
import { SelectInStockProducts } from "./routes/in-stock-products/SelectInStockProducts.jsx";
import { Donations } from "./routes/donations/Donations.jsx";
import { DonationsReport } from "./routes/donations/DonationsReport.jsx";
import { ArrecadacoesReport } from "./routes/arrecadacoes/ArrecadacoesReport.jsx";
import { ReportDiscards } from "./routes/report-discards/ReportDiscards.jsx";
import { ReportDiscardsFilterForm } from "./routes/report-discards/ReportDiscardsFilterForm.jsx";
import { ReportExpiringProducts } from "./routes/report-expiring-products/ReportExpiringProducts.jsx";
import { ReportExpiringProductsFilterForm } from "./routes/report-expiring-products/ReportExpiringProductsFilterForm.jsx";
import { ReportGoals } from "./routes/report-goals/ReportGoals.jsx";
import {
  ReportCollectionsDonations,
} from "./routes/report-collections-donations/ReportCollectionsDonations.jsx";
import {
  ReportCollectionsDonationsFilterForm,
} from "./routes/report-collections-donations/ReportCollectionsDonationsFilterForm.jsx";
import DonationDetails from "./routes/donations/DonationDetails.jsx";
import DiscardForm from "./routes/discards/DiscardForm.jsx";
import { Discards } from "./routes/discards/Discards.jsx";
import DiscardDetails from "./routes/discards/DiscardDetails.jsx";
import { SelectVolunteers } from "./routes/discards/SelectVolunteers.jsx";
import { Goals } from "./routes/goals/Goals.jsx";
import GoalForm from "./routes/goals/GoalForm.jsx";
import GoalDetails from "./routes/goals/GoalDetails.jsx";
import { RequirePermission } from "./components/auth/RequirePermission.jsx";
import { TourGuideProvider } from "./components/tour-guide/TourGuideContext.jsx";

import "./index.css";
import "@sjmc11/tourguidejs/src/scss/tour.scss";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MatchMediaProvider>
      <TourGuideProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/sign-in" element={<SignInForm />} />
            <Route path="/reset-password" element={<ResetPasswordForm />} />
            <Route ErrorBoundary={ErrorBoundary} />

            <Route element={<Layout />}>
              <Route
                path="/produtos-em-estoque/:id/visualizar"
                element={
                  <RequirePermission resource="product" action="view">
                    <InStockProductDetails />
                  </RequirePermission>
                }
              />
              <Route
                path="/produtos-em-estoque"
                element={
                  <RequirePermission resource="product" action="list">
                    <InStockProducts />
                  </RequirePermission>
                }
              />

              <Route
                path="/arrecadacoes"
                element={
                  <RequirePermission resource="product" action="create">
                    <Arrecadacoes />
                  </RequirePermission>
                }
              />
              <Route
                path="/doacoes/cadastrar/:beneficiaryId"
                element={
                  <RequirePermission resource="donation" action="create">
                    <DonationForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/doacoes/:id/visualizar"
                element={
                  <RequirePermission resource="donation" action="view">
                    <DonationDetails />
                  </RequirePermission>
                }
              />
              <Route
                path="/doacoes"
                element={
                  <RequirePermission resource="donation" action="list">
                    <Donations />
                  </RequirePermission>
                }
              />
              <Route
                path="/relatorios/doacoes"
                element={
                  <RequirePermission resource="donation" action="list">
                    <DonationsReport />
                  </RequirePermission>
                }
              />
              <Route
                path="/relatorios/arrecadacoes"
                element={
                  <RequirePermission resource="product" action="list">
                    <ArrecadacoesReport />
                  </RequirePermission>
                }
              />
              <Route
                path="/relatorios/doacoes-x-arrecadações"
                element={
                  <RequirePermission resource="product" action="list">
                    <RequirePermission resource="donation" action="list">
                      <ReportCollectionsDonations />
                    </RequirePermission>
                  </RequirePermission>
                }
              />
              <Route
                path="/relatorios/doacoes-x-arrecadações/filtro"
                element={
                  <RequirePermission resource="product" action="list">
                    <RequirePermission resource="donation" action="list">
                      <ReportCollectionsDonationsFilterForm />
                    </RequirePermission>
                  </RequirePermission>
                }
              />
              <Route
                path="/relatorios/descartes"
                element={
                  <RequirePermission resource="discard" action="list">
                    <ReportDiscards />
                  </RequirePermission>
                }
              />
              <Route
                path="/relatorios/descartes/filtro"
                element={
                  <RequirePermission resource="discard" action="list">
                    <ReportDiscardsFilterForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/relatorios/produtos-a-vencer"
                element={
                  <RequirePermission resource="product" action="list">
                    <ReportExpiringProducts />
                  </RequirePermission>
                }
              />
              <Route
                path="/relatorios/produtos-a-vencer/filtro"
                element={
                  <RequirePermission resource="product" action="list">
                    <ReportExpiringProductsFilterForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/relatorios/metas"
                element={
                  <RequirePermission resource="product" action="list">
                    <ReportGoals />
                  </RequirePermission>
                }
              />
              <Route
                path="/produtos-em-estoque/selecionar"
                element={
                  <RequirePermission resource="donation" action="create">
                    <SelectInStockProducts />
                  </RequirePermission>
                }
              />
              <Route
                path="/produtos-em-estoque/selecionar-descarte"
                element={
                  <RequirePermission resource="discard" action="create">
                    <SelectInStockProducts />
                  </RequirePermission>
                }
              />
              <Route
                path="/descartes/cadastrar"
                element={
                  <RequirePermission resource="discard" action="create">
                    <DiscardForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/descartes"
                element={
                  <RequirePermission resource="discard" action="list">
                    <Discards />
                  </RequirePermission>
                }
              />
              <Route
                path="/descartes/:id/visualizar"
                element={
                  <RequirePermission resource="discard" action="view">
                    <DiscardDetails />
                  </RequirePermission>
                }
              />
              <Route
                path="/voluntarios/selecionar"
                element={
                  <RequirePermission resource="volunteer" action="list">
                    <SelectVolunteers />
                  </RequirePermission>
                }
              />

              <Route
                path="/"
                element={
                  <RequirePermission resource="dashboard" action="view">
                    <AuthGuard />
                  </RequirePermission>
                }
              />
              <Route
                path="/locais-de-armazenamento"
                element={
                  <RequirePermission resource="sala" action="list">
                    <Salas />
                  </RequirePermission>
                }
              />
              <Route
                path="/locais-de-armazenamento/cadastro/:id?"
                element={
                  <RequirePermission
                    resource="sala"
                    action={({ id }) => (id ? "edit" : "create")}
                  >
                    <SalaForm />
                  </RequirePermission>
                }
              />

              <Route
                path="/produtos"
                element={
                  <RequirePermission resource="product" action="list">
                    <Products />
                  </RequirePermission>
                }
              />
              <Route
                path="/produtos/cadastrar"
                element={
                  <RequirePermission resource="product" action="create">
                    <ProductForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/produtos/selecionar"
                element={
                  <RequirePermission resource="product" action="list">
                    <SelectProducts />
                  </RequirePermission>
                }
              />
              <Route
                path="/produtos/:id/visualizar"
                element={
                  <RequirePermission resource="product" action="view">
                    <ProductDetails />
                  </RequirePermission>
                }
              />
              <Route
                path="/produtos/:id"
                element={
                  <RequirePermission resource="product" action="edit">
                    <ProductForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/metas"
                element={
                  <RequirePermission resource="product" action="list">
                    <Goals />
                  </RequirePermission>
                }
              />
              <Route
                path="/metas/cadastrar"
                element={
                  <RequirePermission resource="product" action="create">
                    <GoalForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/metas/:id/visualizar"
                element={
                  <RequirePermission resource="product" action="view">
                    <GoalDetails />
                  </RequirePermission>
                }
              />

              <Route
                path="/unidades-de-medida"
                element={
                  <RequirePermission resource="measuring_unit" action="list">
                    <MeasuringUnits />
                  </RequirePermission>
                }
              />
              <Route
                path="/unidades-de-medida/cadastrar"
                element={
                  <RequirePermission resource="measuring_unit" action="create">
                    <MeasuringUnitsForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/unidades-de-medida/:id/visualizar"
                element={
                  <RequirePermission resource="measuring_unit" action="view">
                    <MeasuringUnitsDetails />
                  </RequirePermission>
                }
              />
              <Route
                path="/unidades-de-medida/:id"
                element={
                  <RequirePermission resource="measuring_unit" action="edit">
                    <MeasuringUnitsForm />
                  </RequirePermission>
                }
              />

              <Route
                path="/tipos-de-alocacao"
                element={
                  <RequirePermission resource="allocation_type" action="list">
                    <AllocationTypes />
                  </RequirePermission>
                }
              />
              <Route
                path="/niveis-de-acesso"
                element={
                  <RequirePermission resource="role" action="list">
                    <Roles />
                  </RequirePermission>
                }
              />
              <Route
                path="/niveis-de-acesso/cadastrar"
                element={
                  <RequirePermission resource="role" action="create">
                    <RolesForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/niveis-de-acesso/:id/visualizar"
                element={
                  <RequirePermission resource="role" action="view">
                    <RoleDetailsForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/niveis-de-acesso/:id"
                element={
                  <RequirePermission resource="role" action="edit">
                    <RolesForm />
                  </RequirePermission>
                }
              />

              <Route
                path="/contas-a-pagar"
                element={
                  <RequirePermission resource="bill" action="list">
                    <Bills />
                  </RequirePermission>
                }
              />
              <Route
                path="/contas-a-pagar/lancar"
                element={
                  <RequirePermission resource="bill" action="create">
                    <CreateBillForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/contas-a-pagar/:id/baixa"
                element={
                  <RequirePermission resource="bill" action="pay">
                    <PayBillForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/contas-a-pagar/:id/cancelar"
                element={
                  <RequirePermission resource="bill" action="delete">
                    <CancelBillForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/contas-a-pagar/:id/visualizar"
                element={
                  <RequirePermission resource="bill" action="view">
                    <ShowBillForm />
                  </RequirePermission>
                }
              />

              <Route
                path="/beneficiarios"
                element={
                  <RequirePermission resource="beneficiary" action="list">
                    <Beneficiaries />
                  </RequirePermission>
                }
              />
              <Route
                path="/beneficiarios/cadastrar"
                element={
                  <RequirePermission resource="beneficiary" action="create">
                    <BeneficiaryForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/beneficiarios/:id/visualizar"
                element={
                  <RequirePermission resource="beneficiary" action="view">
                    <BeneficiaryDetails />
                  </RequirePermission>
                }
              />
              <Route
                path="/beneficiarios/:id"
                element={
                  <RequirePermission resource="beneficiary" action="edit">
                    <BeneficiaryForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/familias"
                element={
                  <RequirePermission resource="family" action="list">
                    <Families />
                  </RequirePermission>
                }
              />
              <Route
                path="/familias/cadastrar"
                element={
                  <RequirePermission resource="family" action="create">
                    <FamilyForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/atendimentos"
                element={
                  <RequirePermission resource="attendance" action="list">
                    <Attendances />
                  </RequirePermission>
                }
              />
              <Route
                path="/atendimentos/cadastrar/:id"
                element={
                  <RequirePermission resource="attendance" action="edit">
                    <AttendanceForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/atendimentos/cancelar"
                element={
                  <RequirePermission resource="attendance" action="delete">
                    <CancelAttendanceForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/atendimentos/:id/visualizar"
                element={
                  <RequirePermission resource="attendance" action="view">
                    <AttendanceDetails />
                  </RequirePermission>
                }
              />
              <Route
                path="/atendimento/:id"
                element={
                  <RequirePermission resource="attendance" action="edit">
                    <EditAttendanceForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/familias/:id/visualizar"
                element={
                  <RequirePermission resource="family" action="view">
                    <FamilyDetails />
                  </RequirePermission>
                }
              />
              <Route
                path="/familias/:id"
                element={
                  <RequirePermission resource="family" action="edit">
                    <FamilyForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/doadores"
                element={
                  <RequirePermission resource="donor" action="list">
                    <App />
                  </RequirePermission>
                }
              />

              <Route
                path="/voluntarios"
                element={
                  <RequirePermission resource="volunteer" action="list">
                    <Volunteers />
                  </RequirePermission>
                }
              />
              <Route
                path="/voluntarios/cadastrar"
                element={
                  <RequirePermission resource="volunteer" action="create">
                    <CreateVolunteerForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/voluntarios/:id/visualizar"
                element={
                  <RequirePermission resource="volunteer" action="view">
                    <VolunteerDetailsForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/voluntarios/:id"
                element={
                  <RequirePermission resource="volunteer" action="edit">
                    <EditVolunteerForm />
                  </RequirePermission>
                }
              />

              <Route
                path="/alocacoes"
                element={
                  <RequirePermission resource="volunteer" action="list">
                    <Allocations />
                  </RequirePermission>
                }
              />
              <Route
                path="/alocacoes/cadastrar"
                element={
                  <RequirePermission resource="volunteer" action="create">
                    <AllocationForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/alocacoes/voluntario/:volunteerId"
                element={
                  <RequirePermission resource="volunteer" action="create">
                    <AllocationForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/alocacoes/:id/visualizar"
                element={
                  <RequirePermission resource="volunteer" action="view">
                    <AllocationDetails />
                  </RequirePermission>
                }
              />
              <Route
                path="/alocacoes/:id"
                element={
                  <RequirePermission resource="volunteer" action="edit">
                    <AllocationForm />
                  </RequirePermission>
                }
              />

              <Route
                path="/usuarios"
                element={
                  <RequirePermission resource="user" action="list">
                    <Users />
                  </RequirePermission>
                }
              />
              <Route
                path="/usuarios/cadastrar"
                element={
                  <RequirePermission resource="user" action="create">
                    <CreateUsersForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/usuarios/:id/visualizar"
                element={
                  <RequirePermission resource="user" action="view">
                    <UserDetailsForm />
                  </RequirePermission>
                }
              />
              <Route
                path="/usuarios/:id"
                element={
                  <RequirePermission resource="user" action="edit">
                    <EditUserForm />
                  </RequirePermission>
                }
              />

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>

        <ToastTray />
      </TourGuideProvider>
    </MatchMediaProvider>
  </StrictMode>,
);
