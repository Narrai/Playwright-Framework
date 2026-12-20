import * as fs from "fs";
import { parse } from "csv-parse/sync";
import * as XLSX from "xlsx";

export class DataProvider {
  static readJson(filePath: string) {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw);
  }

  static readCSV(filePath: string) {
    const raw = fs.readFileSync(filePath, "utf-8");
    return parse(raw, {
      columns: true,
      skipEmptyLines: true,
    });
  }

  static readExcel(filePath: string){
    const workbook = XLSX.readFile(filePath)
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    return XLSX.utils.sheet_to_json(worksheet, {header: 1})
  }
}
