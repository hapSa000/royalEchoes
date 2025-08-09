import React from "react";
import { Provider } from "react-redux";
import { store } from "./src/redux";
import Routes from "./src/navigations/routes";

export default function App() {
  return (
    <Provider store={store}>
      <Routes />
    </Provider>
  );
}
