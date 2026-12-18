import Banner from "./_components/banner/banner";
import DreamHome from "./_components/banner/dreamhome";
import fourHomes from "./_components/buildingcards/action";
import ChosenBuildings from "./_components/chosen-buildings/chosen";
import DanishHome from "./_components/danishhome/danishhome";
import Tilmeld from "./_components/tilmeld/tilmeld"
export default async function Home() {

  const homesData = await fourHomes();
  //hvorfor? fordi det virker.

  return (
    <>
      <Banner />
      <DreamHome />
      <DanishHome />
      <ChosenBuildings homesData={homesData} />
      <Tilmeld />
    </>
  );
}