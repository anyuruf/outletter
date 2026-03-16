import { useEffect, useState } from "react";
import { Switch } from '@/components/ui/switch'
import { MoonIcon, SunMediumIcon } from "lucide-react";
import { Theme, useTheme } from "remix-themes";

const ThemeSwitch = () => {
	const [theme, setTheme] = useTheme();
	const [checked, setChecked] = useState(theme !== Theme.LIGHT);

	useEffect(() => {
		setTheme(checked ? Theme.DARK : Theme.LIGHT);
	}, [checked, setTheme]);

	return (
		<Switch
			checked={checked}
			className="h-7 w-12"
			icon={
				checked ? (
					<MoonIcon className="h-4 w-4" />
				) : (
					<SunMediumIcon className="h-4 w-4" />
				)
			}
			onCheckedChange={setChecked}
			thumbClassName="h-6 w-6 data-[state=checked]:translate-x-5"
		/>
	);
}

export default ThemeSwitch;
