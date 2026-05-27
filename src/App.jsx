import { useState } from "react";
import {
  Battery,
  IndianRupee,
  Sun,
  TrendingUp,
} from "lucide-react";

function App() {
  const [solarMW, setSolarMW] = useState(20);
  const [batteryMWh, setBatteryMWh] = useState(40);
  const [ppa, setPpa] = useState(4.5);
  const [cuf, setCuf] = useState(22);

  const solarCost = solarMW * 4;
  const batteryCost = batteryMWh * 2;
  const totalCost = solarCost + batteryCost + 15;

  const annualEnergy = solarMW * 8760 * (cuf / 100);

  const annualRevenue = (annualEnergy * ppa) / 10000000;

  const annualProfit = annualRevenue - 3;

  const payback = totalCost / annualProfit;

  return (
    <div
      style={{
        background: "#081028",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial",
        padding: "30px",
      }}
    >

      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >
        <h1 style={{ fontSize: "38px" }}>
          SolarSync Dashboard
        </h1>

        <div style={{ opacity: 0.7 }}>
          Renewable Energy Financial Platform
        </div>
      </div>

      {/* TOP CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >

        <Card
          title="Total CAPEX"
          value={`₹ ${totalCost.toFixed(1)} Cr`}
          icon={<IndianRupee />}
        />

        <Card
          title="Annual Revenue"
          value={`₹ ${annualRevenue.toFixed(1)} Cr`}
          icon={<TrendingUp />}
        />

        <Card
          title="Solar Capacity"
          value={`${solarMW} MW`}
          icon={<Sun />}
        />

        <Card
          title="Battery Storage"
          value={`${batteryMWh} MWh`}
          icon={<Battery />}
        />

      </div>

      {/* MAIN SECTION */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
        }}
      >

        {/* INPUT PANEL */}

        <div
          style={{
            background: "#111c44",
            padding: "30px",
            borderRadius: "20px",
          }}
        >

          <h2 style={{ marginBottom: "25px" }}>
            Plant Inputs
          </h2>

          <InputField
            label="Solar Plant Size (MW)"
            value={solarMW}
            setValue={setSolarMW}
          />

          <InputField
            label="Battery Size (MWh)"
            value={batteryMWh}
            setValue={setBatteryMWh}
          />

          <InputField
            label="PPA Tariff (₹/kWh)"
            value={ppa}
            setValue={setPpa}
          />

          <InputField
            label="CUF (%)"
            value={cuf}
            setValue={setCuf}
          />

        </div>

        {/* RESULTS PANEL */}

        <div
          style={{
            background: "#111c44",
            padding: "30px",
            borderRadius: "20px",
          }}
        >

          <h2 style={{ marginBottom: "25px" }}>
            Financial Analytics
          </h2>

          <AnalyticsRow
            title="Solar Cost"
            value={`₹ ${solarCost.toFixed(2)} Cr`}
          />

          <AnalyticsRow
            title="Battery Cost"
            value={`₹ ${batteryCost.toFixed(2)} Cr`}
          />

          <AnalyticsRow
            title="Annual Energy"
            value={`${annualEnergy.toFixed(0)} MWh`}
          />

          <AnalyticsRow
            title="Annual Profit"
            value={`₹ ${annualProfit.toFixed(2)} Cr`}
          />

          <AnalyticsRow
            title="Payback Period"
            value={`${payback.toFixed(1)} Years`}
          />

        </div>

      </div>

    </div>
  );
}

function Card({ title, value, icon }) {
  return (
    <div
      style={{
        background: "#111c44",
        padding: "25px",
        borderRadius: "18px",
      }}
    >
      <div style={{ opacity: 0.7 }}>{title}</div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "15px",
          alignItems: "center",
        }}
      >
        <h2>{value}</h2>
        {icon}
      </div>
    </div>
  );
}

function InputField({ label, value, setValue }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label>{label}</label>

      <input
        type="number"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        style={{
          width: "100%",
          padding: "14px",
          marginTop: "8px",
          borderRadius: "10px",
          border: "none",
          fontSize: "16px",
        }}
      />
    </div>
  );
}

function AnalyticsRow({ title, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "20px",
        background: "#1a275c",
        padding: "18px",
        borderRadius: "12px",
      }}
    >
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default App;