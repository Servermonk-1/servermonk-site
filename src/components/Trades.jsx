import { trades } from '../data/trades.js'
import { formatDate, out } from '../lib.js'
import List from './List.jsx'

export default function Trades() {
  return (
    <List items={trades} limit={8} noun="trades" className="articles">
      {(trade) => (
        <article className="article" key={trade.date + trade.market}>
          <h3>{trade.side} {trade.market}: {trade.result}</h3>
          <p>In at {trade.entry}, out at {trade.exit}. {trade.lesson}</p>
          <p className="meta">{formatDate(trade.date)}{trade.url && <> <a href={trade.url} {...out}>See the proof</a></>}</p>
        </article>
      )}
    </List>
  )
}
