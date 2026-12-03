# routes/profit.py — Profit Estimation API endpoint (pure math, no ML model needed)

from flask import Blueprint, request, jsonify

profit_bp = Blueprint("profit", __name__)


@profit_bp.route("/predict_profit", methods=["POST"])
def predict_profit():
    """
    POST /api/predict_profit
    Input JSON: { yield_kg, price_per_kg, cost }
    Returns: { profit, revenue, roi_percent, verdict }
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No data provided"}), 400

        yield_kg = float(data.get("yield_kg", 0))
        price_per_kg = float(data.get("price_per_kg", 0))
        cost = float(data.get("cost", 0))

        if yield_kg < 0 or price_per_kg < 0 or cost < 0:
            return jsonify({"error": "Values cannot be negative"}), 400

        # Core calculation
        revenue = yield_kg * price_per_kg
        profit = revenue - cost
        roi = round((profit / cost) * 100, 1) if cost > 0 else 0

        # Verdict based on profit
        if profit > 0:
            verdict = "Profitable ✅"
            advice = "Great! Your farming activity is profitable. Consider reinvesting in quality seeds or irrigation."
        elif profit == 0:
            verdict = "Break Even ⚖️"
            advice = "You're breaking even. Try reducing input costs or increasing yield to improve profit."
        else:
            verdict = "Loss ❌"
            advice = "This activity is at a loss. Consider switching crops, reducing costs, or seeking government subsidies."

        return jsonify({
            "yield_kg": yield_kg,
            "price_per_kg": price_per_kg,
            "total_cost": cost,
            "revenue": round(revenue, 2),
            "profit": round(profit, 2),
            "roi_percent": roi,
            "verdict": verdict,
            "advice": advice,
        })

    except ValueError as e:
        return jsonify({"error": f"Invalid input: {str(e)}"}), 400
    except Exception as e:
        return jsonify({"error": f"Profit calculation failed: {str(e)}"}), 500
