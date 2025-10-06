// App.jsx
import React from "react";
import {algoliasearch} from "algoliasearch";
import { getAlgoliaResults } from "@algolia/autocomplete-js";
import { Autocomplete } from "./Autocomplete";
import './App.css';


const INDEX_NAME = "instant_search";
const searchClient = algoliasearch("latency", "6be0576ff61c053d5f9a3225e2a90f76");

function App() {
  return (
    <div>
      <h1>Algolia Search v5 Demo</h1>
      <div className="search-panel__results">
        <Autocomplete
          placeholder="Search…"
          openOnFocus={true}
          getSources={({ query }) => [
            {
              sourceId: "hits",
              getItems() {
                return getAlgoliaResults({
                  searchClient,
                  queries: [
                    {
                      indexName: INDEX_NAME,
                      query,
                      params: {
                        hitsPerPage: 5,
                      },
                    },
                  ],
                });
              },
              templates: {
                item({ item, components }) {
                  // `item` is a hit object from Algolia
                  return (
                    <article className="aa-item">
                      <img className="aa-img" src={item.image} alt={item.name} />
                      <div>
                          <h3>
                          <components.Highlight hit={item} attribute="name" />
                          </h3>
                      </div>
                      <div className="description">
                        <p>
                        {item.description}
                        </p>
                      </div>
                    </article>
                  );
                },
                noResults() {
                  return <div>No results found</div>;
                },
              },
            },
          ]}
        />
      </div>
    </div>
  );
}

export default App;
