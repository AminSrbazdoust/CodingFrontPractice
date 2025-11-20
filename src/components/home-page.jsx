import { Fragment, useEffect, useState } from "react";
import Movies from "./movies";
export default function MovieList() {
  return (
    <Fragment>
      <Movies page="1" />
      <Movies page="2" />
      <Movies page="3" />
      <Movies page="4" />
    </Fragment>
  );
}
