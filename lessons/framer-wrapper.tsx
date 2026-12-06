// @framerSupportedLayoutWidth any
// @framerSupportedLayoutHeight any
// Rubab Lessons: a private notebook and player; the lessons inside are encrypted. Source: github.com/nabilrahman/home/tree/master/lessons
// The password box lives on the page itself (not in the frame) so password managers can fill it.
import * as React from "react"

const CSS = `
.rlk{position:absolute;inset:0;z-index:2;display:grid;place-items:center;padding:16px;background:#f1f3f0;color:#1d2420;font-family:Manrope,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:15px;line-height:1.55}
.rlk form{display:grid;gap:14px;width:min(340px,100%);box-sizing:border-box;text-align:center;background:#fbfcfa;border:1px solid #dde1db;border-radius:16px;padding:32px 24px;box-shadow:0 1px 2px rgb(20 30 25/.05),0 4px 16px rgb(20 30 25/.05)}
.rlk h1{font-family:Sora,"Segoe UI",system-ui,sans-serif;font-weight:600;font-size:26px;margin:0;line-height:1.2;letter-spacing:-.01em}
.rlk p{margin:0;color:#68726c}
.rlk input.pw{padding:12px 14px;border:1px solid #dde1db;border-radius:10px;background:#f1f3f0;color:inherit;font:inherit;font-size:17px;text-align:center}
.rlk button{cursor:pointer;border:1px solid #2c6e61;background:#2c6e61;color:#f7fbf9;border-radius:999px;padding:9px 15px;font:inherit;font-weight:700;font-size:14px}
.rlk .err{color:#b4583f;min-height:1.5em;font-size:14px}
.rlk .user{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.rlk :focus-visible{outline:2px solid #2c6e61;outline-offset:2px}
@media (prefers-color-scheme: dark){
.rlk{background:#131715;color:#e3e9e5}
.rlk form{background:#1a1f1d;border-color:#2b3330;box-shadow:0 1px 2px rgb(0 0 0/.3)}
.rlk p{color:#97a39c}
.rlk input.pw{background:#131715;border-color:#2b3330}
.rlk button{background:#7fc2b1;border-color:#7fc2b1;color:#0f1c18}
.rlk .err{color:#e0876f}
.rlk :focus-visible{outline-color:#7fc2b1}}
`

export default function RubabLessonsApp(props) {
    const frame = React.useRef(null)
    const [locked, setLocked] = React.useState(false)
    const [msg, setMsg] = React.useState("")
    const [pw, setPw] = React.useState("")
    const inner = () => {
        try {
            const d = frame.current && frame.current.contentDocument
            return d && d.getElementById("lock") ? d : null
        } catch (e) {
            return null
        }
    }
    React.useEffect(() => {
        const t = setInterval(() => {
            const d = inner()
            if (!d) return
            const isLocked = !d.getElementById("lock").hidden
            setLocked(isLocked)
            const e = d.getElementById("pwErr")
            setMsg(isLocked && e ? e.textContent || "" : "")
            if (!isLocked) setPw("")
        }, 250)
        return () => clearInterval(t)
    }, [])
    const submit = (e) => {
        e.preventDefault()
        const d = inner()
        if (!d) return
        d.getElementById("pw").value = pw
        d.getElementById("lockForm").requestSubmit()
    }
    return (
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <style>{CSS}</style>
            <iframe
                ref={frame}
                srcDoc={APP}
                title="Rubab Lessons"
                allow="autoplay; fullscreen"
                style={{ width: "100%", height: "100%", border: "none", display: "block", background: "#f1f3f0" }}
            />
            {locked && (
                <div className="rlk">
                    <form onSubmit={submit} method="post" action="#">
                        <h1>Rubab Lessons</h1>
                        <p>Enter the password to open your lessons.</p>
                        <input className="user" type="text" name="username" autoComplete="username" value="Rubab Lessons" readOnly tabIndex={-1} aria-hidden="true" />
                        <input className="pw" type="password" name="password" id="password" autoComplete="current-password" aria-label="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
                        <button type="submit">Open</button>
                        <div className="err" role="alert">{msg}</div>
                    </form>
                </div>
            )}
        </div>
    )
}

