export interface Menu {
	category: string;
	plans: {
		name: string;
		price: number;
		description?: string;
	}[];
}

export const menus: Menu[] = [
	{
		category: 'カット',
		plans: [
			{
				name: '一般',
				price: 4500
			},
			{
				name: '中学生・高校生',
				price: 3500
			},
			{
				name: '子供(小学生以下)',
				price: 2200
			}
		]
	},
	{
		category: 'カラー',
		plans: [
			{
				name: 'カットカラー（リタッチ）',
				price: 7700,
				description: 'カット＋カラー（リタッチ45日以内）'
			},
			{
				name: 'カットカラー全体染め',
				price: 9900,
				description: 'カット＋カラー全体染め、全体ロングは＋￥1100'
			},
			{
				name: 'カラー（リタッチのみ）',
				price: 5500,
				description: 'リタッチ2cm以内'
			},
			{
				name: '店長イチオシ！和漢カラー、カット、トリートメント',
				price: 13200,
				description: 'ハーブトリートメントカラー'
			},
			{
				name: '和漢カラーのみ',
				price: 7700,
				description: '和漢ハーブカラー、カットなし'
			}
		]
	},
	{
		category: 'その他',
		plans: [
			{
				name: 'パーマ＋カット',
				price: 9900
			},
			{
				name: 'デジタルパーマ＋カット',
				price: 21000
			},
			{
				name: '縮毛矯正(ポイント前髪のみ)',
				price: 9900
			},
			{
				name: '縮毛矯正＋カット',
				price: 21000
			},
			{
				name: '縮毛矯正＋カット＋カラー',
				price: 23000
			},
			{
				name: 'パリジェンヌ(まつ毛カール)',
				price: 6600
			}
		]
	}
];
