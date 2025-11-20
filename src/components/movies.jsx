import axios from "axios";
import { Fragment, useEffect, useState } from "react";
import "../style/global.css";
import { Spin } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faHeart,
  faUser,
  faFolderOpen,
  faPeopleGroup,
  faGlobe,
} from "@fortawesome/free-solid-svg-icons";

export default function Movies({ page }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(function () {
    setLoading(true);
    axios
      .get(`https://moviesapi.codingfront.dev/api/v1/movies?page= ${page}`)
      .then(function (res) {
        setMovies(res.data.data);
        setLoading(false);
      })
      .catch(function (error) {
        setLoading(true);
      });
  }, []);
  const IMDB_URL = "https://www.imdb.com/title/";
  return (
    <Fragment>
      <div className="container ">
        <div className="movieList  d-flex g-30 direction-col">
          {loading ? (
            <Spin />
          ) : (
            <Fragment>
              {movies.map(
                ({
                  id,
                  title,
                  genres,
                  poster,
                  imdb_id,
                  runtime,
                  director,
                  country,
                  actors,
                  plot,
                  imdb_rating,
                }) => {
                  return (
                    <div key={id} className="movieCard d-flex align-start">
                      <div className="cover">
                        <div className="poster">
                          <a target="_blank" href={`${IMDB_URL}${imdb_id}`}>
                            <img src={poster} alt={title} />
                          </a>
                        </div>
                      </div>
                      <div className="info">
                        <div className="cardHeader d-flex justy-between align-center">
                          <div className="title">
                            <h2>{title.toUpperCase()}</h2>
                          </div>
                          <div className="rating d-flex  align-center direction-col">
                            <span className="border-bottom d-flex  align-center  ">
                              <FontAwesomeIcon icon={faHeart} />
                              <span className="or-color ">{imdb_rating}</span>
                              <p>/10</p>
                            </span>
                            <h3 class="imdb">imdb</h3>
                          </div>
                        </div>
                        <ul className="infolist">
                          <li className=" d-flex align-center g-10">
                            <FontAwesomeIcon
                              icon={faClock}
                              className="or-color"
                            />
                            <span>
                              Time:
                              {runtime}
                            </span>
                          </li>
                          <li className="d-flex align-center g-10">
                            <FontAwesomeIcon
                              icon={faFolderOpen}
                              className="or-color"
                            />
                            <p>Genres: {genres.join(", ")}</p>
                          </li>
                          <li className="d-flex align-center g-10">
                            <FontAwesomeIcon
                              icon={faUser}
                              className="or-color"
                            />
                            <p>Director: {director}</p>
                          </li>
                          <li className="d-flex align-center g-10">
                            <FontAwesomeIcon
                              icon={faPeopleGroup}
                              className="or-color"
                            />
                            <p>Stars: {actors}</p>
                          </li>
                          <li className="d-flex align-center g-10">
                            <FontAwesomeIcon
                              icon={faGlobe}
                              className="or-color"
                            />
                            <p>Country: {country}</p>
                          </li>
                          <li className="d-flex align-center g-10">
                            <p>{plot}</p>
                          </li>
                        </ul>
                      </div>
                    </div>
                  );
                }
              )}
            </Fragment>
          )}
        </div>
      </div>
    </Fragment>
  );
}
