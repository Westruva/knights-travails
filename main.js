function knightMoves(start, end) {
	const moves = [
		[2, 1],
		[2, -1],
		[-2, 1],
		[-2, -1],
		[1, 2],
		[1, -2],
		[-1, 2],
		[-1, -2],
	];

	const queue = [[start, [start]]];
	const visited = new Set();
	visited.add(start.toString());

	while (queue.length > 0) {
		const [current, path] = queue.shift();

		if (current[0] === end[0] && current[1] === end[1]) {
			console.log(
				`You made it in ${path.length - 1} moves! Here's your path:`,
			);
			return path;
		}

		for (const move of moves) {
			const next = [current[0] + move[0], current[1] + move[1]];

			if (next[0] >= 0 && next[0] < 8 && next[1] >= 0 && next[1] < 8) {
				const nextKey = next.toString();
				if (!visited.has(nextKey)) {
					visited.add(nextKey);

					queue.push([next, [...path, next]]);
				}
			}
		}
	}

	return [];
}

console.log(knightMoves([0, 0], [1, 2]));

console.log(knightMoves([0, 0], [7, 7]));

console.log(knightMoves([3, 3], [4, 3]));
