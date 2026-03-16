import type { Meta, StoryObj } from "@storybook/react-vite"

import SearchForm from "@/components/headers/search-form";

/**
 * An image element with a fallback for representing the user.
 */
const meta = {
    title: "components/SearchForm",
    component: SearchForm,
    tags: ["autodocs"],
    argTypes: {},
    render: () => (
        <SearchForm  />
    ),
    parameters: {
        layout: "toplevel",
    },
} satisfies Meta<typeof SearchForm>

export default meta

type Story = StoryObj<typeof meta>

/**
 * The default form of the avatar.
 */
export const Default: Story = {}
