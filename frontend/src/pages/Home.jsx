import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { Menu } from "@base-ui/react/menu"
import { Avatar } from "@base-ui/react/avatar"
import { Bot, ChevronDown, LogOut, Plug, Plus, User } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { logout } from "@/features/auth"
import { cn } from "@/lib/utils"
import { setuserData } from "@/redux/userSlice"

const featureLinks = [
  { label: "My Agents", to: "/my-agents", icon: Bot },
  { label: "Create New Agent", to: "/create-new-agent", icon: Plus },
  { label: "Integrations", to: "/integrations", icon: Plug },
]

export default function Home() {
  const [logoutLoading, setLogoutLoading] = useState(false)
  const dispatch = useDispatch()
  const { userData } = useSelector((state) => state.user)

  const handleLogout = async () => {
    setLogoutLoading(true)
    try {
      await logout()
      dispatch(setuserData(null))
    } finally {
      setLogoutLoading(false)
    }
  }

  const avatarSrc = userData?.avatar || userData?.photoURL || userData?.picture

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/favicon.svg"
              alt="Automation and AI logo"
              className="h-7 w-7 shrink-0"
            />
            <span className="text-base font-semibold tracking-tight">
              Automation and AI
            </span>
          </Link>

          {userData ? (
            <Menu.Root>
              <Menu.Trigger
                aria-label="User menu"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon-lg" }),
                  "rounded-full p-0"
                )}
              >
                <Avatar.Root className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-muted text-foreground">
                  {avatarSrc ? (
                    <Avatar.Image
                      src={avatarSrc}
                      alt={userData?.name || "User profile"}
                      className="size-full object-cover"
                    />
                  ) : null}
                  <Avatar.Fallback className="flex size-full items-center justify-center">
                    <User className="size-4" />
                  </Avatar.Fallback>
                </Avatar.Root>
              </Menu.Trigger>

              <Menu.Portal>
                <Menu.Positioner align="end" sideOffset={8} className="z-50">
                  <Menu.Popup className="min-w-44 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-md outline-none">
                    {userData?.name ? (
                      <>
                        <div className="px-2.5 py-1.5 text-xs font-medium text-muted-foreground">
                          {userData.name}
                        </div>
                        <Separator className="my-1" />
                      </>
                    ) : null}
                    <Menu.Item
                      disabled={logoutLoading}
                      onClick={handleLogout}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-destructive outline-none select-none data-[highlighted]:bg-destructive/10 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                    >
                      <LogOut className="size-4" />
                      {logoutLoading ? "Logging out..." : "Logout"}
                    </Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          ) : null}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mt-12 flex items-center justify-between gap-4">
          <Menu.Root>
            <Menu.Trigger
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "gap-2"
              )}
            >
              Features
              <ChevronDown className="size-4 text-muted-foreground" />
            </Menu.Trigger>

            <Menu.Portal>
              <Menu.Positioner align="start" sideOffset={8} className="z-50">
                <Menu.Popup className="min-w-52 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-md outline-none">
                  {featureLinks.map(({ label, to, icon: Icon }) => (
                    <Menu.LinkItem
                      key={to}
                      closeOnClick
                      render={<Link to={to} />}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-popover-foreground no-underline outline-none select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground"
                    >
                      <Icon className="size-4 text-muted-foreground" />
                      {label}
                    </Menu.LinkItem>
                  ))}
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>

        <section className="mt-8">
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome to Automation and AI
          </h1>
          {userData?.name ? (
            <p className="mt-1 text-sm text-muted-foreground">
              Hello, {userData.name}!
            </p>
          ) : null}
        </section>
      </main>
    </div>
  )
}
