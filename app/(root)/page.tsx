import DoughnutChart from "@/components/DoughnutChart";
import Headerbox from "@/components/Headerbox";
import RightSidebar from "@/components/RightSidebar";
import TotalBalanceBox from "@/components/TotalBalanceBox";
import Image from "next/image";

export default function Home() {
  const loggedIN = {
    firstName: "Eljan",
    lastName: "Simuratli",
    email: "simuratli@gmail.com"
  };
  return (
    <section className="home flex w-full flex-row max-xl:max-h-screen max-xl:overflow-y-scroll">
      <div className="home-content flex w-full flex-1 flex-col gap-8 px-5 sm:px-8 py-7 lg:py-12 xl:px-10 2xl:px-14 xl:max-h-screen xl:overflow-y-scroll">
       <header className="home-header">
         <Headerbox
          title="Welcome"
          type="greeting"
          subtext="Acccess and manage your finances with ease"
          user={loggedIN?.firstName || "Guest"}
        />
         <TotalBalanceBox
          accounts={[]}
          totalBanks={1}
          totalCurrentBalance={12567}
        />
       </header>
       Recent Transactions
      </div>
      <RightSidebar
        user={loggedIN}
        transactions={[]}
        banks={[{currentBalance: 12567},{
          currentBalance: 127
        }]}
      />
    </section>
  );
}
