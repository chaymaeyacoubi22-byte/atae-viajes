import Navbar from "../components/common/Navbar";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        {children}
      </main>
    </>
  );
};

export default MainLayout;