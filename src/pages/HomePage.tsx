import AnimatedPhoto from "../components/AnimatedPhoto";
import Legend from "../components/Legend";
import OutletContainer from "../components/OutletContainer";

const HomePage = () => {
  return (
    <OutletContainer className="my-auto max-w-[1050px] flex-col gap-12 text-white md:flex-row md:justify-between md:gap-0">
      <Legend />
      <AnimatedPhoto />
    </OutletContainer>
  );
};

export default HomePage;
