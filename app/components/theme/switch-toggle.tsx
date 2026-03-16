import { useEffect, useState } from "react";
import { Switch } from '@/components/ui/switch'
import { MoonIcon, SunMediumIcon } from "lucide-react";
import { Theme, useTheme } from "remix-themes";

const ThemeSwitch = () => {
	const [theme, setTheme] = useTheme();
	const [checked, setChecked] = useState(theme === Theme.DARK);

	useEffect(() => {
		setTheme(checked ? Theme.DARK : Theme.LIGHT);
	}, [checked, setTheme]);

	return (
		<Switch
			checked={checked}
			className="h-6 w-10"
			icon={
				checked ? (
					<MoonIcon className="h-3 w-3" strokeWidth={3} />
				) : (
					<SunMediumIcon className="h-3 w-3" strokeWidth={3} />
				)
			}
			onCheckedChange={setChecked}
			thumbClassName="h-5 w-5 data-[state=checked]:translate-x-4"
		/>
	);
}

export default ThemeSwitch;
