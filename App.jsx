import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
  useNavigate,
} from "react-router-dom";
import React, { useEffect } from "react";
import "./styles/custom.css";
import "./styles/bootstrap.min.css";

// Theme Effect
import { loadThemeColor } from "./components/Utils/theme.js";

// Navbar
import Navbar from "./components/Navbar/Navbar";

// Dashboard
import Dashboard from "./components/Dashboard/dashboard.jsx";

// Master Creation
import UserCreation from "./components/MasterCreation/UserCreation/UserCreation.jsx";
import CustomerCreation from "./components/MasterCreation/CustomerCreation/CustomerCreation.jsx";
import EditUser from "./components/MasterCreation/UserCreation/EditUser.jsx";
import AddCustomer from "./components/MasterCreation/CustomerCreation/AddCustomer.jsx";
import EditCustomer from "./components/MasterCreation/CustomerCreation/EditCustomer.jsx";
import ShopCreation from "./components/MasterCreation/ShopCreation/ShopCreation.jsx";
import EditShop from "./components/MasterCreation/ShopCreation/EditShop.jsx";
import ProductCreation from "./components/MasterCreation/ProductCreation/ProductCreation.jsx";
import EditItem from "./components/MasterCreation/ProductCreation/ItemEdit.jsx";
import BatchCreation from "./components/MasterCreation/BatchCreation/BatchCreation.jsx";
import AddBatch from "./components/MasterCreation/BatchCreation/AddBatch.jsx";
import BatchDetails from "./components/MasterCreation/BatchCreation/BatchDetails.jsx";
import BatchRefDetails from "./components/MasterCreation/BatchCreation/BatchRefDetails.jsx";
import RolePermission from "./components/MasterCreation/RolePermission/RolePermission.jsx";
import WeightEntry from "./components/MasterCreation/WeightEntryCreation/WeightEntryCreation.jsx";
import WeightEntryCreationEdit from "./components/MasterCreation/WeightEntryCreation/WeightEntryCreationEdit.jsx";
import GodownCreation from "./components/MasterCreation/GodownCreation/GodownCreation.jsx";
import Parameter from "./components/MasterCreation/Parameter/parameter.jsx";
import ParameterUpdate from "./components/MasterCreation/Parameter/ParameterUpdate.jsx";
import FakeParameter from "./components/MasterCreation/Parameter/Fakeparameter.jsx";
import ShiptoDelivery from "./components/MasterCreation/ShiptoDelivery/ShipToDelivery.jsx";

// Login and Register
import Login from "./components/Login/login.jsx";
import Register from "./components/Login/Register.jsx";

// Lot, Bag
import LotEntry from "./components/Entry/LotEntry/LotEntry.jsx";
import LotSearch from "./components/Entry/LotEntry/LotSearch.jsx";
import LotCreate from "./components/Entry/LotEntry/LotCreate.jsx";
import LotTimeline from "./components/Entry/LotEntry/LotTimeline.jsx";
import LotEdit from "./components/Entry/LotEntry/LotEdit.jsx";
import LotWeight from "./components/Entry/LotWeightEntry/LotWeightEntry.jsx";
import LotWeightCreate from "./components/Entry/LotWeightEntry/LotWeightCreate.jsx";
import LotWeightList from "./components/Entry/LotWeightEntry/LotWeightEntryList.jsx";
import EmptyBag from "./components/Entry/BagsEntry/EmptyBag.jsx";
import PendingBag from "./components/Entry/PendingBag/PendingBag.jsx";
import DirectSelling from "./components/Entry/DirectSelling/DirectSelling.jsx";
import BagInward from "./components/Entry/BagInwardEntry/BagInwardEntry.jsx";
import BagReport from "./components/Entry/BagRecievedReport/BagRecievedReport.jsx";

import PurchaseBagEmpty from "./components/Entry/PurchaseBagEmpty/PurchaseBagEmpty.jsx";
import PurchaseBagDetail from "./components/Entry/PurchaseBagEmpty/PurchaseBagDetail.jsx";
import PartyReturnBag from "./components/Entry/PartyReturnBag/PartyReturnBag.jsx";
import SakkuEntry from "./components/Entry/SakkuEntry/SakkuEntry.jsx";
import SakkuDetails from "./components/Entry/SakkuEntry/SakkuDetails.jsx";

// Lab Sample
import SampleEntry from "./components/Sample/Sample.jsx";
import SampleCreate from "./components/Sample/SampleCreate.jsx";
import EditSample from "./components/Sample/EditSample.jsx";

// Stock
import RawMaterial from "./components/Stock/RawMaterialStock/RawMaterialStock.jsx";
import RawMaterialDetails from "./components/Stock/RawMaterialStock/RawMaterialDetails.jsx";
import FinshedGoodsStock from "./components/Stock/FinishedGoodsStock/FinishedGoodsStock.jsx";
import CleanedMaterialStock from "./components/Stock/CleanedMaterialStock/CleanedMaterialStock.jsx";
import BatchStock from "./components/Stock/BatchStock/BatchStock.jsx";
import QualityByStock from "./components/Stock/BatchStock/QualityByStock.jsx";
import OtherStocks from "./components/Stock/OthersStock/OtherStocks.jsx";

// Process Taken
import ProcessTaken from "./components/ProcessTaken/ProcessTaken.jsx";
import ProcessEdit from "./components/ProcessTaken/ProcessTakenEdit.jsx";
import ProcessView from "./components/ProcessTaken/ProcessView.jsx";
import "./components/ProcessTaken/ProcessTaken.css";
import ProcessCreate from "./components/ProcessTaken/ProcessCreate.jsx";
import ProcessDetails from "./components/ProcessTaken/ProcessDetails.jsx";

// Order Sheet
import OrderSheet from "./components/OrderSheet/orderSheet.jsx";
import OrderDetails from "./components/OrderSheet/orderDetails.jsx";
import QualityDetails from "./components/OrderSheet/QualityDetails.jsx";
import BrandDetails from "./components/OrderSheet/BrandDetails.jsx";

// Task Created
import TaskCreated from "./components/Task/TaskCreated.jsx";
import TaskDetails from "./components/Task/TaskDetails.jsx";

// Reports
import ShopReport from "./components/Reports/ShopReport/shopReport.jsx";
import ShopReportDetails from "./components/Reports/ShopReport/ShopReportDetails.jsx";
import SaleReport from "./components/Reports/SalesReport/salesReport.jsx";
import SaleReportDetails from "./components/Reports/SalesReport/SalesReportDetails.jsx";
import LabSampleReport from "./components/Reports/LabSampleReport/labSampleReport.jsx";
import LabSampleReportDetails from "./components/Reports/LabSampleReport/lab-sample-report-details.jsx";
import ApprovedProcess from "./components/Reports/ProcessTakenReport/ApprovedProcess.jsx";
import PolishReport from "./components/Reports/PolishReport/PolishReport.jsx";
import PolishDetails from "./components/Reports/PolishDetails/PolishDetails.jsx";
import GodownReceipt from "./components/Reports/GodownReceipt/GodownReceipt.jsx";
import ProcessTakenFullDetails from "./components/Reports/ProcessTakenReport/ProcessTakenFullDetails.jsx";
import BatchReport from "./components/Reports/BatchReport/BatchReport.jsx";
import BatchReportDetails from "./components/Reports/BatchReport/BatchRefDetails.jsx";
import ConversionReport from "./components/Reports/ConversionReport/ConversionReport.jsx";
import ConversionDetailsReport from "./components/Reports/ConversionReport/ConversionDetailsReport.jsx";
import DirectSellingReport from "./components/Reports/DirectSellingReport/DirectSellingReport.jsx";
import DirectSellingReportDetails from "./components/Reports/DirectSellingReport/DirectSellingReportDetails.jsx";
import PendingReport from "./components/Reports/PendingReport/PendingReport.jsx";
import GodownTransferReport from "./components/Reports/GodownTransferReport/GodownTransferReport.jsx";
import GodownTransferDetails from "./components/Reports/GodownTransferReport/GodownTransferDetails.jsx";

// Convertion Entry
import ConvertionEntry from "./components/ConvertionEntry/ConvertionEntry.jsx";
import ConvertionDetailList from "./components/ConvertionEntry/ConversionDetailList.jsx";
import ConvertionDetailEdit from "./components/ConvertionEntry/ConversionDetailEdit.jsx";
import RoundDetails from "./components/ConvertionEntry/RoundDetails.jsx";
import PowderStockDetails from "./components/ConvertionEntry/PowderStockDetails.jsx";

// Godown Transfer
import GodownTransfer from "./components/Godown Transfer/GodownTransfer.jsx";
import GodownTransferList from "./components/Godown Transfer/godowntransferlist.jsx";
import GodownTransferEdit from "./components/Godown Transfer/godowntransferEdit.jsx";

// Main Stock
import MainStockList from "./components/MainStock/mainStockList.jsx";
import MainStockCreate from "./components/MainStock/MainStockCreate.jsx";
import MainStockView from "./components/MainStock/MainStockDetailsList.jsx";
import FinishedGoodsDispatch from "./components/MainStock/FinishedGoodsDispatch";

// Dispatch Details
import ViewOrderDetails from "./components/Dispatch/ViewOrderDetails.jsx";
import DispatchDetails from "./components/Dispatch/DispatchDetails.jsx";
import DispatchList from "./components/Dispatch/DispatchList.jsx";
import PendingDispatch from "./components/Dispatch/PendingDispatch.jsx";
import Dispatch from "./components/Dispatch/Dispatch.jsx";
import DispatchListDetails from "./components/Dispatch/DispatchListDetails.jsx";

// Tracking
import Tracking from "./components/Tracking/LiveTracking.jsx";

// Polish and Unpolish
import PolishUnpolishCreate from "./components/PolishUnpolish/polishUnpolishCreate.jsx";
import PolishUnpolishEdit from "./components/PolishUnpolish/polishUnpolishEdit.jsx";
import PolishUnpolishList from "./components/PolishUnpolish/polishUnpolishList.jsx";
import PolishBagDetails from "./components/PolishUnpolish/PolishBagDetails.jsx";

// Toaster
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Attendance
import Attendance from "./components/Attendance/AttendancePunch/Attendance.jsx";
import WorkerAttendance from "./components/Attendance/WorkerAttendance/WorkerAttendance.jsx";
import SalarySlips from "./components/Attendance/SalarySlips/SalarySlips.jsx";
import PayHead from "./components/Attendance/PayHead/PayHead.jsx";
import LeaveTypes from "./components/Attendance/LeaveTypes/LeaveTypes.jsx";
import HolidayList from "./components/Attendance/HolidayList/HolidayList.jsx";
import LeaveManagement from "./components/Attendance/LeaveManagement/LeaveManagement.jsx";
import OtManagement from "./components/Attendance/OtManagement/OtManagement.jsx";
import EmployeeList from "./components/Attendance/EmployeeList/EmployeeList.jsx";
import EmployeeSalary from "./components/Attendance/EmployeeList/EmployeeSalary.jsx";
import EmployeeCreate from "./components/Attendance/EmployeeCreate/EmployeeCreate.jsx";
import EmployeeAttendance from "./components/Attendance/EmployeeList/EmployeeAttendance.jsx";
import OrderSheetEdit from "./components/OrderSheet/ordersheetEdit.jsx";

import MaintenanceList from "./components/Maintenance/MaintenanceSubCategory.jsx";
import MaintenanceCategory from "./components/Maintenance/MaintenanceCategory.jsx";
import MaintenanceEdit from "./components/Maintenance/MaintenanceEdit.jsx";

import ResearchDevelopment from "./components/ResearchDevelopment/RND.jsx";
import PurchasePlanning from "./components/ResearchDevelopment/PurchasePlanning.jsx";
import AllStocks from "./components/ResearchDevelopment/AllStocks.jsx";
import QualityRate from "./components/ResearchDevelopment/QualityRate.jsx";
import ReceivedReport from "./components/ResearchDevelopment/ReceivedReport.jsx";
import TimeLine from "./components/ResearchDevelopment/TimeLine.jsx";

// Protected Route
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const session_id = localStorage.getItem("session_id");

  console.log(session_id);

  if (!token || !session_id) {
    localStorage.clear();
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    const savedColor = localStorage.getItem("themeColor");

    console.log(savedColor);

    if (savedColor) {
      loadThemeColor(savedColor);
    }
  }, []);

  return children;
};

const AppLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  const hideNavbarOnRoutes = ["/login"];
  const shouldShowNavbar = !hideNavbarOnRoutes.includes(location.pathname);

  const checkToken = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      localStorage.clear();
      navigate("/login", { replace: true });
    }
  };

  return (
    <>
      <ToastContainer />
      {shouldShowNavbar && isAuthenticated && <Navbar />}
      <Routes>
        {/* Login and Register */}
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />}
        />
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Master Creation */}
        <Route
          path="/user-creation"
          element={
            <ProtectedRoute>
              <UserCreation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-user/:id"
          element={
            <ProtectedRoute>
              <EditUser />
            </ProtectedRoute>
          }
        />

        <Route
          path="/customer-creation"
          element={
            <ProtectedRoute>
              <CustomerCreation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-customer"
          element={
            <ProtectedRoute>
              <AddCustomer />
            </ProtectedRoute>
          }
        />
        <Route
          path="/EditCustomer/:id"
          element={
            <ProtectedRoute>
              <EditCustomer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/shop-creation"
          element={
            <ProtectedRoute>
              <ShopCreation />
            </ProtectedRoute>
          }
        />
        <Route path="/edit-shop/:id" element={<EditShop />} />

        <Route
          path="/product-creation"
          element={
            <ProtectedRoute>
              <ProductCreation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/item-edit/:id"
          element={
            <ProtectedRoute>
              <EditItem />
            </ProtectedRoute>
          }
        />

        <Route
          path="/batch-creation"
          element={
            <ProtectedRoute>
              <BatchCreation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/batch-create"
          element={
            <ProtectedRoute>
              <AddBatch />
            </ProtectedRoute>
          }
        />
        <Route
          path="/batch-details/:id"
          element={
            <ProtectedRoute>
              <BatchDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/batch-ref-details"
          element={
            <ProtectedRoute>
              <BatchRefDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/parameter-creation"
          element={
            <ProtectedRoute>
              <Parameter />
            </ProtectedRoute>
          }
        />
        <Route
          path="/parameter-update/:id"
          element={
            <ProtectedRoute>
              <ParameterUpdate />
            </ProtectedRoute>
          }
        />

         <Route
          path="/fake-parameter"
          element={
            <ProtectedRoute>
              <FakeParameter />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ship-to-delivery"
          element={
            <ProtectedRoute>
              <ShiptoDelivery />
            </ProtectedRoute>
          }
        />

        <Route
          path="/role-permission"
          element={
            <ProtectedRoute>
              <RolePermission />
            </ProtectedRoute>
          }
        />

        <Route
          path="/weight-entry"
          element={
            <ProtectedRoute>
              <WeightEntry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/weight-entry-edit/:id"
          element={
            <ProtectedRoute>
              <WeightEntryCreationEdit />
            </ProtectedRoute>
          }
        />

        <Route
          path="/godown-creation"
          element={
            <ProtectedRoute>
              <GodownCreation />
            </ProtectedRoute>
          }
        />

        {/* Lot, bag */}
        <Route
          path="/lot-entry"
          element={
            <ProtectedRoute>
              <LotEntry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lot-search"
          element={
            <ProtectedRoute>
              <LotSearch />
            </ProtectedRoute>
          }
        />

        <Route
          path="/lot-edit/:id"
          element={
            <ProtectedRoute>
              <LotEdit />
            </ProtectedRoute>
          }
        />

        <Route
          path="/lot-create"
          element={
            <ProtectedRoute>
              <LotCreate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/lotTimeline/:id"
          element={
            <ProtectedRoute>
              <LotTimeline />
            </ProtectedRoute>
          }
        />

        <Route
          path="/lot-weight"
          element={
            <ProtectedRoute>
              <LotWeight />
            </ProtectedRoute>
          }
        />

        <Route
          path="/lot-weight-create/:id"
          element={
            <ProtectedRoute>
              <LotWeightCreate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/lotweight-list"
          element={
            <ProtectedRoute>
              <LotWeightList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/empty-bag"
          element={
            <ProtectedRoute>
              <EmptyBag />
            </ProtectedRoute>
          }
        />

        <Route
          path="/purchase-bag-empty"
          element={
            <ProtectedRoute>
              <PurchaseBagEmpty />
            </ProtectedRoute>
          }
        />

        <Route
          path="/purchase-bag-detail/:id"
          element={
            <ProtectedRoute>
              <PurchaseBagDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sakku-entry"
          element={
            <ProtectedRoute>
              <SakkuEntry />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sakku-details/:id"
          element={
            <ProtectedRoute>
              <SakkuDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/party-return-bag"
          element={
            <ProtectedRoute>
              <PartyReturnBag />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pending-bag"
          element={
            <ProtectedRoute>
              <PendingBag />
            </ProtectedRoute>
          }
        />

        <Route
          path="/direct-selling"
          element={
            <ProtectedRoute>
              <DirectSelling />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bag-inward"
          element={
            <ProtectedRoute>
              <BagInward />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bag-report"
          element={
            <ProtectedRoute>
              <BagReport />
            </ProtectedRoute>
          }
        />

        {/* Sample */}
        <Route
          path="/sample-entry"
          element={
            <ProtectedRoute>
              <SampleEntry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sample-create"
          element={
            <ProtectedRoute>
              <SampleCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-sample/:id"
          element={
            <ProtectedRoute>
              <EditSample />
            </ProtectedRoute>
          }
        />

        {/* Stock */}
        <Route
          path="/raw-material"
          element={
            <ProtectedRoute>
              <RawMaterial />
            </ProtectedRoute>
          }
        />
        <Route
          path="/raw-material-details"
          element={
            <ProtectedRoute>
              <RawMaterialDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finished-goods-stock"
          element={
            <ProtectedRoute>
              <FinshedGoodsStock />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cleaned-material"
          element={
            <ProtectedRoute>
              <CleanedMaterialStock />
            </ProtectedRoute>
          }
        />
        <Route
          path="/batch-stock"
          element={
            <ProtectedRoute>
              <BatchStock />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quality-by-stock"
          element={
            <ProtectedRoute>
              <QualityByStock />
            </ProtectedRoute>
          }
        />
        <Route
          path="/other-stocks"
          element={
            <ProtectedRoute>
              <OtherStocks />
            </ProtectedRoute>
          }
        />

        {/* Process Taken */}
        <Route
          path="/process-edit/:id"
          element={
            <ProtectedRoute>
              <ProcessEdit />
            </ProtectedRoute>
          }
        />

        <Route
          path="/process-view/:id"
          element={
            <ProtectedRoute>
              <ProcessView />
            </ProtectedRoute>
          }
        />

        <Route
          path="/process-create"
          element={
            <ProtectedRoute>
              <ProcessCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/process-details/:id"
          element={
            <ProtectedRoute>
              <ProcessDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/process-taken"
          element={
            <ProtectedRoute>
              <ProcessTaken />
            </ProtectedRoute>
          }
        />
        {/* Order Sheet */}
        <Route
          path="/order-sheet"
          element={
            <ProtectedRoute>
              <OrderSheet />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order-details/:id"
          element={
            <ProtectedRoute>
              <OrderDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quality-details/:id"
          element={
            <ProtectedRoute>
              <QualityDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/brand-details/:id"
          element={
            <ProtectedRoute>
              <BrandDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ordersheet-edit/:id"
          element={
            <ProtectedRoute>
              <OrderSheetEdit />
            </ProtectedRoute>
          }
        />

        {/* Task Created */}
        <Route
          path="/task-created"
          element={
            <ProtectedRoute>
              <TaskCreated />
            </ProtectedRoute>
          }
        />
        <Route
          path="/task-details/:id"
          element={
            <ProtectedRoute>
              <TaskDetails />
            </ProtectedRoute>
          }
        />

        {/* Report */}
        <Route
          path="/purchase-report"
          element={
            <ProtectedRoute>
              <ShopReport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/purchase-details/:id"
          element={
            <ProtectedRoute>
              <ShopReportDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sale-report"
          element={
            <ProtectedRoute>
              <SaleReport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sale-report-details/:id"
          element={
            <ProtectedRoute>
              <SaleReportDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lab-sample-report"
          element={
            <ProtectedRoute>
              <LabSampleReport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lab-sample-report-details/:id"
          element={
            <ProtectedRoute>
              <LabSampleReportDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/process-finished-details"
          element={
            <ProtectedRoute>
              <ApprovedProcess />
            </ProtectedRoute>
          }
        />

        <Route
          path="/polish-report"
          element={
            <ProtectedRoute>
              <PolishReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/polish-details/:id"
          element={
            <ProtectedRoute>
              <PolishDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/process-full-details"
          element={
            <ProtectedRoute>
              <ProcessTakenFullDetails />
            </ProtectedRoute>
          }
        />

        <Route path="/polish-bags/:id" element={<PolishBagDetails />} />
        <Route
          path="/batch-report"
          element={
            <ProtectedRoute>
              <BatchReport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/batch-report-details/:id"
          element={
            <ProtectedRoute>
              <BatchReportDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/conversion-report"
          element={
            <ProtectedRoute>
              <ConversionReport />
            </ProtectedRoute>
          }
        />
        <Route
          path="/conversion-details-report/:id"
          element={
            <ProtectedRoute>
              <ConversionDetailsReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/direct-selling-report"
          element={
            <ProtectedRoute>
              <DirectSellingReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/direct-selling-report-details/:id"
          element={
            <ProtectedRoute>
              <DirectSellingReportDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pending-report"
          element={
            <ProtectedRoute>
              <PendingReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/receipt"
          element={
            <ProtectedRoute>
              <GodownReceipt />
            </ProtectedRoute>
          }
        />
        <Route
          path="/godown-transfer-report"
          element={
            <ProtectedRoute>
              <GodownTransferReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/godown-transfer-details/:id"
          element={
            <ProtectedRoute>
              <GodownTransferDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/godown-transfer-edit/:id"
          element={
            <ProtectedRoute>
              <GodownTransferEdit />
            </ProtectedRoute>
          }
        />

        {/* Convertion Entry */}
        <Route
          path="/convertion-entry"
          element={
            <ProtectedRoute>
              <ConvertionEntry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/convertion-details-list"
          element={
            <ProtectedRoute>
              <ConvertionDetailList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/convertion-details-edit/:id"
          element={
            <ProtectedRoute>
              <ConvertionDetailEdit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/round-details/:id"
          element={
            <ProtectedRoute>
              <RoundDetails />
            </ProtectedRoute>
          }
        />

         <Route
          path="/powder-stock-details/:id"
          element={
            <ProtectedRoute>
              <PowderStockDetails />
            </ProtectedRoute>
          }
        />

        {/* Godown Transfer */}
        <Route
          path="/godown-transfer-list"
          element={
            <ProtectedRoute>
              <GodownTransferList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/godown-transfer"
          element={
            <ProtectedRoute>
              <GodownTransfer />
            </ProtectedRoute>
          }
        />

        {/* Main Stock */}
        <Route
          path="/main-stock-list"
          element={
            <ProtectedRoute>
              <MainStockList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dispatch/:id"
          element={
            <ProtectedRoute>
              <FinishedGoodsDispatch />
            </ProtectedRoute>
          }
        />
        <Route
          path="/main-stock-create/:id"
          element={
            <ProtectedRoute>
              <MainStockCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/main-stock/:id"
          element={
            <ProtectedRoute>
              <MainStockView />
            </ProtectedRoute>
          }
        />

        {/* Dispatch Details */}
        <Route
          path="/view-order-details/:id"
          element={
            <ProtectedRoute>
              <ViewOrderDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dispatch-details/:id"
          element={
            <ProtectedRoute>
              <DispatchDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dispatch-list"
          element={
            <ProtectedRoute>
              <DispatchList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dispatch"
          element={
            <ProtectedRoute>
              <Dispatch />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dispatch-list-details/:id"
          element={
            <ProtectedRoute>
              <DispatchListDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pending-dispatch"
          element={
            <ProtectedRoute>
              <PendingDispatch />
            </ProtectedRoute>
          }
        />

        {/* Tracking */}
        <Route
          path="/tracking"
          element={
            <ProtectedRoute>
              <Tracking />
            </ProtectedRoute>
          }
        />

        {/* Polish and Unpolish */}
        <Route
          path="/polish-unpolish-create"
          element={
            <ProtectedRoute>
              <PolishUnpolishCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/polish-unpolish-edit/:id"
          element={
            <ProtectedRoute>
              <PolishUnpolishEdit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/polish-unpolish-list"
          element={
            <ProtectedRoute>
              <PolishUnpolishList />
            </ProtectedRoute>
          }
        />

        {/* Attendance */}
        <Route
          path="/attendance"
          element={
            <ProtectedRoute>
              <Attendance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/worker-attendance"
          element={
            <ProtectedRoute>
              <WorkerAttendance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/salary-slips"
          element={
            <ProtectedRoute>
              <SalarySlips />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pay-head"
          element={
            <ProtectedRoute>
              <PayHead />
            </ProtectedRoute>
          }
        />
        <Route
          path="/leave-types"
          element={
            <ProtectedRoute>
              <LeaveTypes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/holiday-list"
          element={
            <ProtectedRoute>
              <HolidayList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/leave-management"
          element={
            <ProtectedRoute>
              <LeaveManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ot-management"
          element={
            <ProtectedRoute>
              <OtManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee-list"
          element={
            <ProtectedRoute>
              <EmployeeList />
            </ProtectedRoute>
          }
        />
         <Route
          path="/employee-salary/:id"
          element={
            <ProtectedRoute>
              <EmployeeSalary />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee-create"
          element={
            <ProtectedRoute>
              <EmployeeCreate />
            </ProtectedRoute>
          }
        />

        {/* Maintenace */}
        <Route
          path="/maintenance-list"
          element={
            <ProtectedRoute>
              <MaintenanceList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/maintenance-category"
          element={
            <ProtectedRoute>
              <MaintenanceCategory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/maintenance-edit/:id"
          element={
            <ProtectedRoute>
              <MaintenanceEdit />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee-attendance"
          element={
            <ProtectedRoute>
              <EmployeeAttendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/research-development"
          element={
            <ProtectedRoute>
              <ResearchDevelopment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/purchase-planing"
          element={
            <ProtectedRoute>
              <PurchasePlanning />
            </ProtectedRoute>
          }
        />

        <Route
          path="/allStocks"
          element={
            <ProtectedRoute>
              <AllStocks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/receivedreport"
          element={
            <ProtectedRoute>
              <ReceivedReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/quality-rate"
          element={
            <ProtectedRoute>
              <QualityRate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/timeLine/:id"
          element={
            <ProtectedRoute>
              <TimeLine />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
};

export default App;
