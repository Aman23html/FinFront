import * as  XLSX from 'xlsx';

export const exportToExcel = (data, fileName = "transactions") =>{
    if(!data || data.length === 0){
        alert("No data to export !");
        return;
    }

    try {
        const workbook = XLSX.utils.book_new();
        const worksheet = XLSX.utils.json_to_sheet(data);
        XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

        XLSX.writeFile(workbook, `${fileName}.xlsx`, { bookType: 'xlsx' });
    } catch (error) {
        console.error("Export error :" , error);
        alert ("Error exporting Data, try again")
        
    }
}