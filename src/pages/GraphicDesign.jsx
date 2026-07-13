import { useState } from "react";

import GraphicHero from "../components/graphic/GraphicHero";
import GraphicFilter from "../components/graphic/GraphicFilter";
import GraphicCard from "../components/graphic/GraphicCard";
import GraphicLightbox from "../components/graphic/GraphicLightbox";

import graphicDesignData from "../data/graphicDesignData";

import "../components/graphic/graphic.css";

export default function GraphicDesign() {

  const [selectedCategory,
    setSelectedCategory] =
    useState("All");

  const [preview,
    setPreview] =
    useState(null);

  const filteredData =
    selectedCategory === "All"
      ? graphicDesignData
      : graphicDesignData.filter(
          item =>
            item.category ===
            selectedCategory
        );

  return (
    <>
      <GraphicHero />

      <section className="section">

        <div className="container">

          <GraphicFilter
            selected={
              selectedCategory
            }
            setSelected={
              setSelectedCategory
            }
          />

          <div className="masonry-grid">

            {filteredData.map(
              item => (
                <GraphicCard
                  key={item.id}
                  item={item}
                  onClick={
                    setPreview
                  }
                />
              )
            )}

          </div>

        </div>

      </section>

      <GraphicLightbox
        image={preview}
        close={() =>
          setPreview(null)
        }
      />
    </>
  );
}