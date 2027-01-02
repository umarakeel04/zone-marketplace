import App from "../App";

export function getStaticProps() {
  return { props: { generatedAt: Date.now() } };
}

export default App;
