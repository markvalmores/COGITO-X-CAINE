import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { Idea } from "../types";

interface MetricScatterPlotProps {
  ideas: Idea[];
  selectedIdeaId?: string;
  onSelectIdea: (idea: Idea) => void;
}

export default function MetricScatterPlot({
  ideas,
  selectedIdeaId,
  onSelectIdea
}: MetricScatterPlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [tooltip, setTooltip] = useState<{
    show: boolean;
    x: number;
    y: number;
    title: string;
    tagline: string;
    entropy: number;
    arousal: number;
    category: string;
  } | null>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    // Clear previous drawing
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Get live dimensions of container for responsive calculation
    const containerWidth = containerRef.current.clientWidth || 500;
    const height = 300;
    const padding = { top: 25, right: 30, bottom: 40, left: 45 };

    // Set dimensions
    svg.attr("width", containerWidth).attr("height", height);

    // Filter/extract data points
    const dataset = ideas.map(idea => {
      const entropy = idea.brainMetrics?.entropy ?? idea.score.bizarreness;
      const arousal = idea.brainMetrics?.arousal ?? idea.score.originality;
      return {
        id: idea.id,
        title: idea.title,
        tagline: idea.tagline,
        category: idea.category,
        entropy,
        arousal,
        rawIdea: idea
      };
    });

    // Color definitions corresponding to App badges
    const categoryColors: Record<string, string> = {
      paradigm: "#c084fc", // purple
      "bio-digital": "#4ade80", // green
      invention: "#22d3ee", // cyan
      aesthetic: "#f472b6", // pink
      metaphysics: "#fbbf24" // amber
    };
    const defaultColor = "#a1a1aa"; // grey

    // Scales
    const xScale = d3.scaleLinear()
      .domain([0, 100])
      .range([padding.left, containerWidth - padding.right]);

    const yScale = d3.scaleLinear()
      .domain([0, 100])
      .range([height - padding.bottom, padding.top]);

    // Draw grid lines
    const makeXGridlines = () => d3.axisBottom(xScale).ticks(5);
    const makeYGridlines = () => d3.axisLeft(yScale).ticks(5);

    // X Grid
    svg.append("g")
      .attr("class", "grid text-zinc-900 opacity-20")
      .attr("transform", `translate(0, ${height - padding.bottom})`)
      .call(
        makeXGridlines()
          .tickSize(-(height - padding.top - padding.bottom))
          .tickFormat(() => "")
      );

    // Y Grid
    svg.append("g")
      .attr("class", "grid text-zinc-900 opacity-20")
      .attr("transform", `translate(${padding.left}, 0)`)
      .call(
        makeYGridlines()
          .tickSize(-(containerWidth - padding.left - padding.right))
          .tickFormat(() => "")
      );

    // Draw Axes
    const xAxis = d3.axisBottom(xScale).ticks(5).tickFormat(d => `${d}%`);
    const yAxis = d3.axisLeft(yScale).ticks(5).tickFormat(d => `${d}%`);

    // X Axis group
    svg.append("g")
      .attr("transform", `translate(0, ${height - padding.bottom})`)
      .attr("class", "text-zinc-500 font-mono text-[9px] stroke-zinc-800")
      .call(xAxis)
      .call(g => g.select(".domain").attr("stroke", "#27272a"))
      .call(g => g.selectAll(".tick line").attr("stroke", "#27272a"));

    // Y Axis group
    svg.append("g")
      .attr("transform", `translate(${padding.left}, 0)`)
      .attr("class", "text-zinc-500 font-mono text-[9px] stroke-zinc-800")
      .call(yAxis)
      .call(g => g.select(".domain").attr("stroke", "#27272a"))
      .call(g => g.selectAll(".tick line").attr("stroke", "#27272a"));

    // X Label
    svg.append("text")
      .attr("x", containerWidth / 2 + padding.left / 2)
      .attr("y", height - 8)
      .attr("text-anchor", "middle")
      .attr("class", "fill-zinc-650 font-mono text-[9px] uppercase tracking-widest font-black")
      .text("Brain Entropy (Chaos Index)");

    // Y Label
    svg.append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -height / 2 + padding.top / 2)
      .attr("y", 12)
      .attr("text-anchor", "middle")
      .attr("class", "fill-zinc-650 font-mono text-[9px] uppercase tracking-widest font-black")
      .text("Creative Arousal");

    // Draw points
    const pointsGroup = svg.append("g").attr("class", "points");

    const points = pointsGroup.selectAll("g.point")
      .data(dataset)
      .enter()
      .append("g")
      .attr("class", "point-group cursor-pointer")
      .on("click", (event, d) => {
        onSelectIdea(d.rawIdea);
      })
      .on("mouseenter", (event, d) => {
        // Find coordinate relative to parent ref
        const containerRect = containerRef.current?.getBoundingClientRect();
        if (containerRect) {
          const relativeX = event.clientX - containerRect.left;
          const relativeY = event.clientY - containerRect.top;
          setTooltip({
            show: true,
            x: relativeX,
            y: relativeY - 14,
            title: d.title,
            tagline: d.tagline,
            entropy: d.entropy,
            arousal: d.arousal,
            category: d.category
          });
        }

        // Highlight this selector dot with D3
        d3.select(event.currentTarget).select("circle")
          .transition()
          .duration(150)
          .attr("r", 10)
          .attr("stroke", "#ffffff")
          .attr("stroke-width", 2);
      })
      .on("mousemove", (event) => {
        const containerRect = containerRef.current?.getBoundingClientRect();
        if (containerRect) {
          const relativeX = event.clientX - containerRect.left;
          const relativeY = event.clientY - containerRect.top;
          setTooltip(prev => prev ? { ...prev, x: relativeX, y: relativeY - 14 } : null);
        }
      })
      .on("mouseleave", (event, d) => {
        setTooltip(null);
        const isSelected = selectedIdeaId === d.id;
        
        d3.select(event.currentTarget).select("circle")
          .transition()
          .duration(150)
          .attr("r", isSelected ? 8 : 5.5)
          .attr("stroke", isSelected ? "#ff4d00" : "transparent")
          .attr("stroke-width", isSelected ? 2.5 : 0);
      });

    // Append pulse rings for selected idea
    points.each(function(d) {
      const isSelected = selectedIdeaId === d.id;
      const cell = d3.select(this);
      
      if (isSelected) {
        // Pulsing ring in background
        cell.append("circle")
          .attr("cx", xScale(d.entropy))
          .attr("cy", yScale(d.arousal))
          .attr("r", 6)
          .attr("fill", "none")
          .attr("stroke", categoryColors[d.category] || defaultColor)
          .attr("stroke-width", 1.5)
          .attr("opacity", 0.8)
          .transition()
          .duration(1500)
          .ease(d3.easeSinOut)
          .attr("r", 16)
          .attr("opacity", 0)
          .on("end", function repeat() {
            d3.select(this)
              .attr("r", 6)
              .attr("opacity", 0.8)
              .transition()
              .duration(1500)
              .ease(d3.easeSinOut)
              .attr("r", 16)
              .attr("opacity", 0)
              .on("end", repeat);
          });
      }
    });

    // Main circle point
    points.append("circle")
      .attr("cx", d => xScale(d.entropy))
      .attr("cy", d => yScale(d.arousal))
      .attr("r", d => selectedIdeaId === d.id ? 8 : 5.5)
      .attr("fill", d => categoryColors[d.category] || defaultColor)
      .attr("stroke", d => selectedIdeaId === d.id ? "#ff4d00" : "transparent")
      .attr("stroke-width", d => selectedIdeaId === d.id ? 2.5 : 0)
      .style("filter", d => selectedIdeaId === d.id ? "drop-shadow(0px 0px 8px rgba(255, 77, 0, 0.4))" : "none")
      .attr("opacity", 0)
      .transition()
      .duration(600)
      .attr("opacity", 0.9);

    // Core point index text
    points.append("text")
      .attr("x", d => xScale(d.entropy))
      .attr("y", d => yScale(d.arousal) + 1.5)
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "middle")
      .attr("class", "fill-black pointer-events-none font-mono font-bold")
      .attr("font-size", d => selectedIdeaId === d.id ? "6px" : "0px");

    // Resize handler
    const handleResize = () => {
      if (containerRef.current) {
        const w = containerRef.current.clientWidth;
        svg.attr("width", w);
        xScale.range([padding.left, w - padding.right]);
        
        svg.select(".grid")
          .call(makeXGridlines().tickSize(-(height - padding.top - padding.bottom)).tickFormat(() => "") as any);

        svg.selectAll("circle")
          .attr("cx", (d: any) => xScale(d.entropy));

        svg.selectAll("text")
          .filter(function() { return d3.select(this).attr("x") !== null; })
          .attr("x", (d: any) => d ? xScale(d.entropy) : parseFloat(d3.select(this).attr("x")));
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);

  }, [ideas, selectedIdeaId]);

  return (
    <div ref={containerRef} className="relative w-full bg-zinc-950 border border-zinc-900 p-4 font-mono select-none overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-[10px] font-black tracking-widest text-[#ff4d00] uppercase">
          COGNITIVE ENTROPY PLANE (D3 SCATTER PLOT)
        </h4>
        <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest">
          INTERACTIVE SPATIAL COG-MAPPING
        </span>
      </div>
      
      <svg ref={svgRef} className="block w-full overflow-visible"></svg>

      {/* Tooltip Overlay */}
      {tooltip && tooltip.show && (
        <div 
          className="absolute z-40 bg-zinc-950 border border-[#ff4d00] p-3 text-left shadow-2xl max-w-[200px] pointer-events-none transition-all duration-75"
          style={{ 
            left: `${tooltip.x + 12}px`, 
            top: `${tooltip.y - 45}px` 
          }}
        >
          <div className="text-[8px] font-black text-[#ff4d00] uppercase tracking-widest mb-1">
            {tooltip.category}
          </div>
          <div className="text-[10px] font-bold text-white uppercase tracking-tight truncate">
            {tooltip.title}
          </div>
          <div className="text-[8px] text-zinc-550 leading-relaxed font-sans line-clamp-2 mt-1">
            {tooltip.tagline}
          </div>
          <div className="mt-2 pt-1 border-t border-zinc-900 flex justify-between text-[8px] font-mono font-bold text-white">
            <span>ENTROPY: {tooltip.entropy}%</span>
            <span>AROUSAL: {tooltip.arousal}%</span>
          </div>
        </div>
      )}
    </div>
  );
}
