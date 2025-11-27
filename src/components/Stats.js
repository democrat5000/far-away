export default function Stats({ items }) {
	// calcs can be skipped if no items. use of early return.
	if (!items.length)
		return (
			<p className='stats'>
				<em>Start adding some items to your packing list. 🚀</em>
			</p>
		);
	const numItems = items.length;
	const numPacked = items.filter((item) => item.packed).length;
	const percentage = Math.round((numPacked / numItems) * 100);

	return (
		<footer className='stats'>
			<em>
				{percentage === 100
					? "You've got everything. You're ready to go! ✈️ "
					: `🧳You have ${numItems} items on your list, and you already packed 
				${numPacked} (${percentage}%).`}
			</em>
		</footer>
	);
}
