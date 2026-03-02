const wc = require("./witness_calculator.js");
const fs = require("fs").promises;

async function main() {
	if (process.argv.length != 5) {
		console.log("Usage: node generate_witness.js <file.wasm> <input.json> <output.wtns>");
		return;
	}

	const input = JSON.parse(await fs.readFile(process.argv[3], "utf8"));
	const buffer = await fs.readFile(process.argv[2]);

	wc(buffer).then(async witnessCalculator => {
		const w = await witnessCalculator.calculateWitness(input, 0);
		/*
		for (let i=0; i< w.length; i++){
			console.log(w[i]);
		}
		*/
		const buff = await witnessCalculator.calculateWTNSBin(input, 0);
		await fs.writeFile(process.argv[4], buff);
	});
}

main().catch((e) => {
	console.error(e);
	process.exit(1);
});
