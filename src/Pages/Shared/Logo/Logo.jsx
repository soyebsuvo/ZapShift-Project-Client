import logo from "../../../../assets/logo.png"

export const Logo = () => {
  return (
    <div className="flex items-end">
        <img src={logo} alt="" />
        <p className="text-3xl -mb-1 -ml-4 font-bold">ZapShift</p>
    </div>
  )
}
