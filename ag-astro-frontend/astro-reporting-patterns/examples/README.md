# Inventory report fixture

Copy `InventoryReport.tsx` into a React 19 project or an Astro project with `@astrojs/react`. Install `d3` and `exceljs` (`npm install d3@7 exceljs@4`); for TypeScript checks also install `@types/d3`. Mount as `<InventoryReport client:load />` in Astro. No service or real data is required.

Select a location and confirm the chart and table update together. Download the workbook and open it in a spreadsheet viewer; it should contain exactly the filtered rows. This fixture builds the workbook locally. For a server-owned report, retain the filter snapshot and validate the download response before treating it as XLSX.
