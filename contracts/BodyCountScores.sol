// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title BodyCountScores
/// @notice On-chain high score leaderboard for the Body Count guessing game.
///         Players submit their best score; the contract keeps personal bests
///         and exposes a sorted top-N leaderboard.
contract BodyCountScores {
    // ─────────────────────────────────────────────────────────────────────────
    // Storage
    // ─────────────────────────────────────────────────────────────────────────

    struct ScoreEntry {
        address player;
        uint256 score;
        uint256 timestamp;
    }

    /// @dev Personal best per address
    mapping(address => uint256) private _bestScores;

    /// @dev Timestamp of personal best submission
    mapping(address => uint256) private _timestamps;

    /// @dev All players who have ever submitted (for leaderboard iteration)
    address[] private _players;
    mapping(address => bool) private _hasPlayed;

    // ─────────────────────────────────────────────────────────────────────────
    // Events
    // ─────────────────────────────────────────────────────────────────────────

    event NewHighScore(address indexed player, uint256 score, uint256 previousBest);
    event ScoreSubmitted(address indexed player, uint256 score);

    // ─────────────────────────────────────────────────────────────────────────
    // Write
    // ─────────────────────────────────────────────────────────────────────────

    /// @notice Submit a score. Stores it only if it beats the personal best.
    function submitScore(uint256 score) external {
        require(score > 0, "Score must be positive");

        uint256 previous = _bestScores[msg.sender];

        if (!_hasPlayed[msg.sender]) {
            _hasPlayed[msg.sender] = true;
            _players.push(msg.sender);
        }

        if (score > previous) {
            _bestScores[msg.sender] = score;
            _timestamps[msg.sender] = block.timestamp;
            emit NewHighScore(msg.sender, score, previous);
        }

        emit ScoreSubmitted(msg.sender, score);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // Read
    // ─────────────────────────────────────────────────────────────────────────

    /// @notice Returns the personal best score of any address.
    function getScore(address player) external view returns (uint256) {
        return _bestScores[player];
    }

    /// @notice Returns top-N entries sorted by score descending.
    ///         Uses a simple selection sort — acceptable for leaderboards up to
    ///         ~500 players. For larger scale, emit events and index off-chain.
    function getLeaderboard(uint256 count) external view returns (ScoreEntry[] memory) {
        uint256 len = _players.length;
        if (len == 0) return new ScoreEntry[](0);

        // Build unsorted list
        ScoreEntry[] memory all = new ScoreEntry[](len);
        for (uint256 i = 0; i < len; i++) {
            address p = _players[i];
            all[i] = ScoreEntry({
                player: p,
                score: _bestScores[p],
                timestamp: _timestamps[p]
            });
        }

        // Selection sort (descending by score, ties broken by earlier timestamp)
        for (uint256 i = 0; i < len - 1; i++) {
            uint256 bestIdx = i;
            for (uint256 j = i + 1; j < len; j++) {
                if (
                    all[j].score > all[bestIdx].score ||
                    (all[j].score == all[bestIdx].score &&
                        all[j].timestamp < all[bestIdx].timestamp)
                ) {
                    bestIdx = j;
                }
            }
            if (bestIdx != i) {
                ScoreEntry memory tmp = all[i];
                all[i] = all[bestIdx];
                all[bestIdx] = tmp;
            }
        }

        // Return top-N (or all if fewer)
        uint256 resultLen = count < len ? count : len;
        ScoreEntry[] memory result = new ScoreEntry[](resultLen);
        for (uint256 i = 0; i < resultLen; i++) {
            result[i] = all[i];
        }
        return result;
    }

    /// @notice Total number of unique players.
    function playerCount() external view returns (uint256) {
        return _players.length;
    }
}
