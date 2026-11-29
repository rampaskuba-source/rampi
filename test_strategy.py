"""Testy strategie. Spuštění: python -m unittest test_strategy"""
import unittest
import strategy as S


class TestStrategy(unittest.TestCase):
    def test_ema_constant(self):
        self.assertEqual(S.ema([5, 5, 5, 5], 3), [5, 5, 5, 5])

    def test_buy_then_stop_loss(self):
        st = {"cash": 50.0, "positions": {}, "trades": []}
        # svíčky [t, o, h, l, c, v]; ind = (EMA20, EMA50, EMA200, ATR)
        candles = [[0, 100, 100, 100, 100, 0], [1, 100, 100, 100, 100, 0], [2, 100, 100, 97, 99, 0]]
        ind = ([1, 3, 3], [2, 2, 2], [90, 90, 90], [1, 1, 1])

        buy = S.step(st, "BTC", candles, 1, ind)[0]
        self.assertEqual(buy["action"], "BUY")
        self.assertEqual((buy["sl"], buy["tp"]), (98, 104))   # 2×ATR / 4×ATR
        self.assertAlmostEqual(buy["qty"], 6)                  # RISK_USD / (2×ATR)

        sell = S.step(st, "BTC", candles, 2, ind)[0]
        self.assertEqual((sell["action"], sell["reason"]), ("SELL", "stop-loss"))
        self.assertEqual(sell["pnl"], -12.59)                  # −$12 riziko − poplatky
        self.assertEqual(st["positions"], {})


if __name__ == "__main__":
    unittest.main()
