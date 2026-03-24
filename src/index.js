import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Provider, useSelector } from "react-redux";

import router from "./router";
import { store } from "./redux/store";
import CircularIndeterminate from "../src/components/Loader/loader1"
const AppWrapper = () => {
  const { loading } = useSelector((state) => state.global);

  return (
    <>
      {loading && (
        <div className="loader">
          <CircularIndeterminate/>
        </div>
      )}

      <RouterProvider router={router} />
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <AppWrapper />
  </Provider>
);