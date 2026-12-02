import Comment from "../types/Comment";

import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

type Props = {
    comment: Comment;
    styled: boolean;
};
// Shared by the styled (sx) and unstyled (style) versions below
const commentBodyStyle = {
    fontSize: 16,
    whiteSpace: "pre-wrap",
    paddingBottom: "1em",
} as const;

const CommentItem: React.FC<Props> = ({ comment, styled }) => {
    if (styled) {
        return (
            <Card sx={{ marginBottom: "1em" }}>
                <CardContent>
                    <Typography variant="body2" color="textPrimary" sx={commentBodyStyle} component="p">
                        {comment.body}
                    </Typography>
                    <Typography color="textSecondary" sx={{ fontSize: 14 }} gutterBottom>
                        {"Posted by " + comment.author + " on " + comment.timestamp.toLocaleString()}
                    </Typography>
                </CardContent>
            </Card>
        );
    }

    // unstyled
    return (
        <li style={commentBodyStyle}>
            {comment.body}
            <br />
            <em>{"posted by " + comment.author + " on " + comment.timestamp.toLocaleString()}</em>
        </li>
    );
};

export default CommentItem;
