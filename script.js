const colors = {
  bg: "#f5f1eb",        // warm off-white
  text: "#1f1a17",      // near-black brown
  muted: "#6f6257",     // secondary text
  market: "#b33a3a",    // dusty alarm red
  generation: "#8c1c13", // deep burnt red
  landfill: "#2f4858",   // polluted blue-gray
  accent: "#d97706"      // rust/orange highlight
};

// <----------------------------------------------------------------------------------->

// dimensions
const margin2 = { top: 40, right: 20, bottom: 50, left: 70 };
const width2 = 600 - margin2.left - margin2.right;
const height2 = 400 - margin2.top - margin2.bottom;

// SVG
const svg2 = d3.select("#market-size-chart")
  .append("svg")
  .attr("width", width2 + margin2.left + margin2.right)
  .attr("height", height2 + margin2.top + margin2.bottom)
  .append("g")
  .attr("transform", `translate(${margin2.left},${margin2.top})`);

// load data
d3.csv("JMM429 Project data - Clean FF Market Value.csv").then(data => {

  // convert types
  data.forEach(d => {
    d.Year = +d.Year;
    d["Market value in billion US Dollars"] = +d["Market value in billion US Dollars"];
  });

  // x scale (categorical)
  const x = d3.scaleBand()
    .domain(data.map(d => d.Year))
    .range([0, width2])
    .padding(0.2);

  // y scale
  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d["Market value in billion US Dollars"])])
    .nice()
    .range([height2, 0]); // flipped so larger values go higher on the screen

  // axes
  svg2.append("g")
    .attr("transform", `translate(0,${height2})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")));

  svg2.append("g")
    .call(d3.axisLeft(y));

  // bars
  svg2.selectAll("rect")
    .data(data)
    .enter()
    .append("rect")
    .attr("x", d => x(d.Year))
    .attr("y", d => y(d["Market value in billion US Dollars"]))
    .attr("width", x.bandwidth())
    .attr("height", d => height2 - y(d["Market value in billion US Dollars"]))
    .attr("fill", colors.market);

  // title
  svg2.append("text")
    .attr("x", width2 / 2) // width/2 centers the title
    .attr("y", -10) // negative y moves it above the chart area
    .attr("text-anchor", "middle") // centers the text on the x coordinate
    .style("font-size", "16px")
    .text("Fast Fashion Market Growth in Billion USD (2010-2020)");
    
// bar labels
svg2.selectAll(".bar-label")
  .data(data)
  .enter()
  .append("text")
  .attr("class", "bar-label")
  .attr("x", d => x(d.Year) + x.bandwidth() / 2)
  .attr("y", d => y(d["Market value in billion US Dollars"]) - 8)
  .attr("text-anchor", "middle")
  .attr("fill", "#2b2118")
  .style("font-size", "12px")
  .style("font-weight", "600")
  .text(d => d["Market value in billion US Dollars"]);

});

// <----------------------------------------------------------------------------------->

// set up dimensions
const margin = { top: 40, right: 100, bottom: 50, left: 70 };
const width = 800 - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

// create SVG
const svg = d3.select("#growth-chart")
  .append("svg")
  .attr("width", width + margin.left + margin.right)
  .attr("height", height + margin.top + margin.bottom)
  .append("g")
  .attr("transform", `translate(${margin.left},${margin.top})`);

// load data
d3.csv("JMM429 Project data - Clean Textile production (1).csv").then(data => {

  // convert strings to numbers
  data.forEach(d => {
    d.Year = +d.Year;
    d.Generation = +d.Generation;
    d.Landfilled = +d.Landfilled;
  });

  // scales
  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d.Year))
    .range([0, width]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => Math.max(d.Generation, d.Landfilled))])
    .nice()
    .range([height, 0]);

  // axes
  svg.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d"))); // removes commas

  svg.append("g")
    .call(d3.axisLeft(y));

  // line generator
  const lineGen = d3.line()
    .x(d => x(d.Year))
    .y(d => y(d.Generation));

  const lineLandfill = d3.line()
    .x(d => x(d.Year))
    .y(d => y(d.Landfilled));

  // draw generation line
  svg.append("path")
    .datum(data)
    .attr("fill", "none")
    .attr("stroke", colors.generation)
    .attr("stroke-width", 3)
    .attr("d", lineGen);

  // draw landfilled line
  svg.append("path")
    .datum(data)
    .attr("fill", "none")
    .attr("stroke", colors.landfill)
    .attr("stroke-width", 3)
    .attr("d", lineLandfill);

  // labels (simple legend)
  svg.append("text")
    .attr("x", width - 120)
    .attr("y", 20)
    .attr("fill", colors.generation)
    .text("Generated");

  svg.append("text")
    .attr("x", width - 120)
    .attr("y", 40)
    .attr("fill", colors.landfill)
    .text("Landfilled");

// title
  svg.append("text")
    .attr("x", width / 2)
    .attr("y", -10)
    .attr("text-anchor", "middle")
    .style("font-size", "16px")
    .text("Textile Generation vs Landfilling in Thousand Tons (2010-2020)");
});

// <----------------------------------------------------------------------------------->

const colors2 = {
  bg: "#f5f1eb",
  text: "#1f1a17",
  muted: "#6f6257",
  high: "#9f2f3f",
  medHigh: "#c96b2c",
  medium: "#d8b64c",
  medLow: "#98a84b",
  low: "#6f7d3c"
};

const rankColor = {
  5: colors2.high,
  4: colors2.medHigh,
  3: colors2.medium,
  2: colors2.medLow,
  1: colors2.low
};

const margin3 = { top: 90, right: 30, bottom: 70, left: 110 };
const width3 = 900 - margin3.left - margin3.right;
const height3 = 420 - margin3.top - margin3.bottom;

const svg3 = d3.select("#materials-chart")
  .append("svg")
  .attr("width", width3 + margin3.left + margin3.right)
  .attr("height", height3 + margin3.top + margin3.bottom)
  .append("g")
  .attr("transform", `translate(${margin3.left},${margin3.top})`);

d3.csv("JMM429 Project data - Clean Impact of manufacturing.csv").then(data => {
  data.forEach(d => {
    d.Rank = +d.Rank;
  });

  const categories = [
    "Climate Change",
    "Land Use",
    "Water Use",
    "Eutrophication",
    "Mineral Resource Use",
    "Fossil Resource Use",
    "Toxicity"
  ];

  const ranks = [5, 4, 3, 2, 1];

  const x = d3.scaleBand()
    .domain(categories)
    .range([0, width3])
    .padding(0.08);

  const y = d3.scaleBand()
    .domain(ranks)
    .range([0, height3])
    .padding(0.08);

  // Title
  svg3.append("text")
    .attr("x", width3 / 2)
    .attr("y", -55)
    .attr("text-anchor", "middle")
    .style("font-size", "18px")
    .style("font-weight", "700")
    .style("fill", colors2.text)
    .text("Which textiles rank worst across environmental impacts?");

  // Subtitle / note
  svg3.append("text")
    .attr("x", width3 / 2)
    .attr("y", -28)
    .attr("text-anchor", "middle")
    .style("font-size", "12px")
    .style("fill", colors2.muted)
    .text("*Rankings compare the relative environmental burden of 1 kg of dyed woven fabric.");

  // Cells
svg3.selectAll(".impact-cell")
  .data(data)
  .enter()
  .append("rect")
  .attr("class", "impact-cell")
  .attr("x", d => x(d.Category))
  .attr("y", d => y(d.Rank))
  .attr("width", x.bandwidth())
  .attr("height", y.bandwidth())
  .attr("rx", 4)
  .attr("fill", d => rankColor[d.Rank]);

// Cell labels
svg3.selectAll(".cell-label")
  .data(data)
  .enter()
  .append("text")
  .attr("class", "cell-label")
  .attr("x", d => x(d.Category) + x.bandwidth() / 2)
  .attr("y", d => y(d.Rank) + y.bandwidth() / 2 + 4)
  .attr("text-anchor", "middle")
  .style("fill", "#fffaf4")
  .style("font-size", "11px")
  .style("font-weight", "600")
  .text(d => d.Textile);

  // Top category labels
  svg3.selectAll(".category-label")
    .data(categories)
    .enter()
    .append("text")
    .attr("class", "category-label")
    .attr("x", d => x(d) + x.bandwidth() / 2)
    .attr("y", -10)
    .attr("text-anchor", "middle")
    .style("font-size", "11px")
    .style("font-weight", "700")
    .style("fill", colors2.text)
    .text(d => d)
    .call(wrapText, x.bandwidth());

  // Left-side rank labels
  svg3.selectAll(".rank-label")
    .data(ranks)
    .enter()
    .append("text")
    .attr("class", "rank-label")
    .attr("x", -18)
    .attr("y", d => y(d) + y.bandwidth() / 2 + 4)
    .attr("text-anchor", "end")
    .style("font-size", "12px")
    .style("font-weight", "600")
    .style("fill", colors2.text)
    .text(d => d);

  // Left-side descriptor
  svg3.append("text")
    .attr("x", -70)
    .attr("y", height3 / 2)
    .attr("text-anchor", "middle")
    .attr("transform", `rotate(-90, -70, ${height3 / 2})`)
    .style("font-size", "12px")
    .style("font-weight", "700")
    .style("fill", colors2.text)
    .text("Impact rank");

  // High / low cues
  svg3.append("text")
    .attr("x", -18)
    .attr("y", y(5) - 10)
    .attr("text-anchor", "end")
    .style("font-size", "11px")
    .style("fill", colors2.high)
    .style("font-weight", "700")
    .text("Higher impact");

  svg3.append("text")
    .attr("x", -18)
    .attr("y", y(1) + y.bandwidth() + 16)
    .attr("text-anchor", "end")
    .style("font-size", "11px")
    .style("fill", colors2.low)
    .style("font-weight", "700")
    .text("Lower impact");

  // Simple legend
  const legendData = [
    { Rank: 5, label: "5" },
    { Rank: 4, label: "4" },
    { Rank: 3, label: "3" },
    { Rank: 2, label: "2" },
    { Rank: 1, label: "1" }
  ];

  const legend = svg3.append("g")
    .attr("transform", `translate(${width3 - 210}, ${height3 + 35})`);

  legend.append("text")
    .attr("x", 0)
    .attr("y", -8)
    .style("font-size", "11px")
    .style("font-weight", "700")
    .style("fill", colors2.text)
    .text("Impact scale");

  legend.selectAll(".legend-box")
    .data(legendData)
    .enter()
    .append("rect")
    .attr("x", (d, i) => i * 34)
    .attr("y", 0)
    .attr("width", 24)
    .attr("height", 14)
    .attr("rx", 2)
    .attr("fill", d => rankColor[d.Rank]);

  legend.selectAll(".legend-label")
    .data(legendData)
    .enter()
    .append("text")
    .attr("x", (d, i) => i * 34 + 12)
    .attr("y", 28)
    .attr("text-anchor", "middle")
    .style("font-size", "10px")
    .style("fill", colors.text)
    .text(d => d.label);
});

// helper for wrapping long category labels
function wrapText(text, width) {
  text.each(function() {
    const text = d3.select(this);
    const words = text.text().split(/\s+/).reverse();
    let word;
    let line = [];
    let lineNumber = 0;
    const lineHeight = 1.1;
    const y = text.attr("y");
    const x = text.attr("x");
    let tspan = text.text(null)
      .append("tspan")
      .attr("x", x)
      .attr("y", y)
      .attr("dy", "0em");

    while ((word = words.pop())) {
      line.push(word);
      tspan.text(line.join(" "));
      if (tspan.node().getComputedTextLength() > width) {
        line.pop();
        tspan.text(line.join(" "));
        line = [word];
        tspan = text.append("tspan")
          .attr("x", x)
          .attr("y", y)
          .attr("dy", `${++lineNumber * lineHeight}em`)
          .text(word);
      }
    }
  });
}
