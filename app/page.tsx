import Bell from "./component/Bell";

export default function Home() {
  return (
    <div style={{ padding: 40 }}>
      <h2 >SFE Notification Test</h2>
      <div className="absolute top-[40px] right-[40px]">
        <Bell />
      </div>
    </div>
  );
}