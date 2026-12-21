import { Layout } from "./layout";
import { Mp4ToMp3 } from "./pages";
import { Seo } from "./components/Seo";

function App() {
  return (
    <>
      <Seo />
      <Layout>
        <Mp4ToMp3 />
      </Layout>
    </>
  );
}

export default App;
