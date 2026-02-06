const fs = require('fs').promises;
const path = require('path');

const readData = async (filename) => {
  try {
    const filePath = path.join(__dirname, '../../data', filename);
    const data = await fs.readFile(filePath, 'utf8');
    
    // Check if file is empty
    if (!data.trim()) {
      console.warn(`File ${filename} is empty. Creating new structure.`);
      return filename === 'products.json' 
        ? { products: [] } 
        : { subscriptions: [] };
    }
    
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.warn(`File ${filename} not found. Creating new structure.`);
      return filename === 'products.json' 
        ? { products: [] } 
        : { subscriptions: [] };
    }
    
    // Handle JSON parsing errors
    if (error instanceof SyntaxError) {
      console.error(`Invalid JSON in ${filename}. Resetting to empty structure.`);
      const defaultData = filename === 'products.json' 
        ? { products: [] } 
        : { subscriptions: [] };
      
      // Auto-fix by writing correct structure
      await writeData(filename, defaultData);
      return defaultData;
    }
    
    throw new Error(`Error reading ${filename}: ${error.message}`);
  }
};

const writeData = async (filename, data) => {
  try {
    const filePath = path.join(__dirname, '../../data', filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    throw new Error(`Error writing to ${filename}: ${error.message}`);
  }
};

const generateId = (items, prefix) => {
  if (items.length === 0) {
    return `${prefix}001`;
  }
  
  const numbers = items
    .map(item => parseInt(item.id.replace(prefix, '')))
    .filter(num => !isNaN(num));
  
  const maxNum = Math.max(...numbers, 0);
  const newNum = maxNum + 1;
  
  return `${prefix}${String(newNum).padStart(3, '0')}`;
};

module.exports = { readData, writeData, generateId };